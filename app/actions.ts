'use server'

import { revalidatePath } from 'next/cache';
import { database_get_data, database_set_data } from '../database';

export async function getQueues() {
    const data = await database_get_data('/');
    return {
        question: data.question || {},
        'pass-off': data['pass-off'] || {},
    };
}

export async function joinQueue(station: number, queue: 'question' | 'pass-off') {
    await database_set_data(`/${queue}/${station}`, { timestamp: Date.now() });
    revalidatePath('/ta');
    revalidatePath(`/station/${station}`);
}

export async function leaveQueue(station: number, queue: 'question' | 'pass-off') {
    await database_set_data(`/${queue}/${station}`, null);
    revalidatePath('/ta');
    revalidatePath(`/station/${station}`);
}

export async function clearQueue(queue: 'question' | 'pass-off') {
    await database_set_data(`/${queue}`, null);
    revalidatePath('/ta');
}

export async function removeStudentFromQueue(station: number, queue: 'question' | 'pass-off') {
    await database_set_data(`/${queue}/${station}`, null);
    revalidatePath('/ta');
    revalidatePath(`/station/${station}`);
}
