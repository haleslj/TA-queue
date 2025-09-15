'use server'

import { revalidatePath } from 'next/cache'
import { database } from '../lib/firebase';
import { ref, set, get, remove } from 'firebase/database';

const TA_PASSWORD = 'your-secret-password'; // Replace with a more secure method

export async function verifyTa(password: string) {
    if (password === TA_PASSWORD) {
        return { success: true };
    }
    return { success: false, message: 'Incorrect password' };
}

export async function joinQueue(stationNumber: number, queueType: 'question' | 'pass-off') {
    const queueRef = ref(database, `queues/${queueType}/${stationNumber}`);
    await set(queueRef, { timestamp: Date.now() });
    revalidatePath('/');
    revalidatePath('/ta');
}

export async function leaveQueue(stationNumber: number, queueType: 'question' | 'pass-off') {
    const queueRef = ref(database, `queues/${queueType}/${stationNumber}`);
    await remove(queueRef);
    revalidatePath('/');
    revalidatePath('/ta');
}

export async function removeFromQueue(stationNumber: number, queueType: 'question' | 'pass-off') {
    const queueRef = ref(database, `queues/${queueType}/${stationNumber}`);
    await remove(queueRef);
    revalidatePath('/ta');
}

export async function clearQueue(queueType: 'question' | 'pass-off' | 'all') {
    if (queueType === 'all') {
        await remove(ref(database, 'queues'));
    } else {
        await remove(ref(database, `queues/${queueType}`));
    }
    revalidatePath('/');
    revalidatePath('/ta');
}

export async function getQueues() {
    const queuesRef = ref(database, 'queues');
    const snapshot = await get(queuesRef);
    if (snapshot.exists()) {
        return snapshot.val();
    }
    return { question: {}, 'pass-off': {} };
}
