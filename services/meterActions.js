'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function recordMeterAction(formData) {
    const supabase = await createClient()


    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }


    const room_id = formData.get('room_id')
    const month = formData.get('month')
    const year = formData.get('year')
    const water_unit = formData.get('water_unit')
    const electric_unit = formData.get('electric_unit')

    if (!room_id || !month || !year || !water_unit || !electric_unit) {
        return { error: 'Missing required fields' }
    }


    const { error } = await supabase
        .from('meter_records')
        .upsert({
            room_id,
            month: parseInt(month),
            year: parseInt(year),
            water_unit: parseFloat(water_unit),
            electric_unit: parseFloat(electric_unit)
        }, {
            onConflict: 'room_id,month,year'
        })

    if (error) {
        console.error('Error recording meter:', error)
        return { error: error.message }
    }

    revalidatePath('/billing')

    return { success: true }
}
