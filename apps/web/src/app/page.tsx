'use client';

import { useState } from 'react';

export default function Home() {
    const [description, setDescription] = useState('');
    const [baseStatus, setBaseStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
    const [stacksStatus, setStacksStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');

    const createOnBase = async () => {
        if (!description) return;
        setBaseStatus('pending');
        try {
            await new Promise(r => setTimeout(r, 2000));
            setBaseStatus('success');
        } catch {
            setBaseStatus('error');
        }
    };

    const createOnStacks = async () => {
        if (!description) return;
        setStacksStatus('pending');
        try {
            await new Promise(r => setTimeout(r, 2000));
            setStacksStatus('success');
        } catch {
            setStacksStatus('error');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <h2 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Chain Vote</h2>
                <p className="text-xl text-muted-foreground">Decentralized Voting Platform</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="border rounded-xl p-6 space-y-4 bg-card text-card-foreground">
                    <h3 className="text-2xl font-bold">Base (EVM)</h3>
                    <input
                        type="text"
                        placeholder="Proposal Description"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <button
                        onClick={createOnBase}
                        disabled={!description || baseStatus === 'pending'}
                        className="w-full bg-primary text-primary-foreground h-10 rounded-md"
                    >
                        {baseStatus === 'pending' ? 'Creating...' : 'Create Proposal'}
                    </button>
                </div>

                <div className="border rounded-xl p-6 space-y-4 bg-card text-card-foreground">
                    <h3 className="text-2xl font-bold">Stacks</h3>
                    <input
                        type="text"
                        placeholder="Proposal Description"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <button
                        onClick={createOnStacks}
                        disabled={!description || stacksStatus === 'pending'}
                        className="w-full bg-primary text-primary-foreground h-10 rounded-md"
                    >
                        {stacksStatus === 'pending' ? 'Creating...' : 'Create Proposal'}
                    </button>
                </div>
            </div>
        </div>
    );
}
