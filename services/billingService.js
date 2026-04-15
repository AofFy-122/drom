import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function generateMonthlyInvoices(month, year, branch_id) {
    const supabase = await createClient()


    const { data: contracts, error: contractError } = await supabase
        .from('contracts')
        .select(`
      id,
      room_id,
      tenant_id,
      rooms!inner(
        monthly_price,
        floor_id,
        floors!inner(
          building_id,
          buildings!inner(branch_id)
        )
      )
    `)
        .eq('is_active', true)

        .eq('rooms.floors.buildings.branch_id', branch_id)

    if (contractError) throw new Error(contractError.message)

    const newInvoices = []


    for (const contract of contracts) {

        const { data: existingInvoice } = await supabase
            .from('invoices')
            .select('id')
            .eq('contract_id', contract.id)
            .eq('month', month)
            .eq('year', year)
            .single()

        if (existingInvoice) continue


        const { data: meterRecord } = await supabase
            .from('meter_records')
            .select('water_unit, electric_unit')
            .eq('room_id', contract.room_id)
            .eq('month', month)
            .eq('year', year)
            .single()

        const rentPrice = parseFloat(contract.rooms.monthly_price)
        let waterCost = 0
        let electricCost = 0


        const WATER_RATE = 18
        const ELECTRIC_RATE = 8

        if (meterRecord) {
            waterCost = parseFloat(meterRecord.water_unit) * WATER_RATE
            electricCost = parseFloat(meterRecord.electric_unit) * ELECTRIC_RATE
        }

        const subtotal = rentPrice + waterCost + electricCost
        const totalAmount = subtotal


        const { data: invoice, error: invoiceError } = await supabase
            .from('invoices')
            .insert([{
                contract_id: contract.id,
                month,
                year,
                subtotal,
                total_amount: totalAmount,
                status: 'pending',
                due_date: new Date(year, month, 5).toISOString()
            }])
            .select()
            .single()

        if (invoiceError) throw new Error(invoiceError.message)


        const items = [
            { invoice_id: invoice.id, name: 'Room Rent', amount: rentPrice }
        ]

        if (waterCost > 0) {
            items.push({ invoice_id: invoice.id, name: 'Water Usage', amount: waterCost })
        }
        if (electricCost > 0) {
            items.push({ invoice_id: invoice.id, name: 'Electricity Usage', amount: electricCost })
        }

        await supabase.from('invoice_items').insert(items)

        newInvoices.push(invoice)
    }

    return newInvoices
}

export async function payInvoiceAction(invoice_id, amount) {
    const supabase = await createClient()


    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }


    const { error: paymentError } = await supabase
        .from('payments')
        .insert([{
            invoice_id,
            amount,
            method: 'cash',
            payment_date: new Date().toISOString()
        }])

    if (paymentError) {
        console.error('Error recording payment:', paymentError)
        return { error: paymentError.message }
    }


    const { error: invoiceError } = await supabase
        .from('invoices')
        .update({ status: 'paid' })
        .eq('id', invoice_id)

    if (invoiceError) {
        console.error('Error updating invoice status:', invoiceError)
        return { error: invoiceError.message }
    }


    revalidatePath('/billing')
    revalidatePath('/dashboard')

    return { success: true }
}
