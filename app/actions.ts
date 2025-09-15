'use server'

import { revalidatePath } from 'next/cache';
import { kv } from '@vercel/kv';

export async function getQueues() {
    const questionQueue = await kv.hgetall('question-queue');
    const passOffQueue = await kv.hgetall('pass-off-queue');
    return { question: questionQueue || {}, 'pass-off': passOffQueue || {} };
}

export async function joinQueue(station: number, queue: 'question' | 'pass-off') {
    await kv.hset(`${queue}-queue`, { [station]: { timestamp: Date.now() } });
    revalidatePath('/ta');
    revalidatePath(`/station/${station}`);
}

export async function leaveQueue(station: number, queue: 'question' | 'pass-off') {
    await kv.hdel(`${queue}-queue`, String(station));
    revalidatePath('/ta');
    revalidatePath(`/station/${station}`);
}

export async function clearQueue(queue: 'question' | 'pass-off') {
    await kv.del(`${queue}-queue`);
    revalidatePath('/ta');
}

export async function removeStudentFromQueue(station: number, queue: 'question' | 'pass-off') {
    await kv.hdel(`${queue}-queue`, String(station));
    revalidatePath('/ta');
    revalidatePath(`/station/${station}`);
}
