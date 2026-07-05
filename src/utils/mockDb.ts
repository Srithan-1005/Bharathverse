
const USERS_KEY = 'bv_virtual_users';

export const mockDb = {
    getUsers: () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),

    saveUser: (user: Record<string, string>) => {
        const users = mockDb.getUsers();
        users.push(user);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    },

    findUser: (email: string) => {
        return mockDb.getUsers().find((u: Record<string, string>) => u.email === email);
    },

    register: async (userData: any) => {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const existing = mockDb.findUser(userData.email);
        if (existing) throw new Error('User already exists in virtual DB');

        const newUser = {
            ...userData,
            id: Math.random().toString(36).substr(2, 9),
            role: 'user'
        };

        mockDb.saveUser(newUser);
        const token = 'mock-jwt-token-' + newUser.id;

        return { token, user: newUser };
    },

    login: async (credentials: any) => {
        await new Promise(resolve => setTimeout(resolve, 800));

        const user = mockDb.findUser(credentials.email);
        if (!user || user.password !== credentials.password) {
            throw new Error('Invalid credentials');
        }

        const token = 'mock-jwt-token-' + user.id;
        return { token, user };
    },

    saveScore: async (scoreData: any) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (!user.id) throw new Error('User not logged in');

        const scores = user.quizScores || [];
        scores.unshift({
            ...scoreData,
            date: new Date().toISOString()
        });

        const updatedUser = { ...user, quizScores: scores };
        localStorage.setItem('user', JSON.stringify(updatedUser));

        // Also update in USERS_KEY
        const users = mockDb.getUsers();
        const userIdx = users.findIndex((u: any) => u.id === user.id);
        if (userIdx !== -1) {
            users[userIdx] = updatedUser;
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }

        return { success: true, user: updatedUser };
    },

    submitContribution: async (contribution: any) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (!user.id) throw new Error('User not logged in');

        const contributions = user.contributions || [];
        contributions.unshift({
            ...contribution,
            date: new Date().toISOString(),
            status: 'Approved' // Auto-approve in mock for demo
        });

        const updatedUser = { ...user, contributions: contributions };
        localStorage.setItem('user', JSON.stringify(updatedUser));

        const users = mockDb.getUsers();
        const userIdx = users.findIndex((u: any) => u.id === user.id);
        if (userIdx !== -1) {
            users[userIdx] = updatedUser;
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }

        return { success: true, user: updatedUser };
    }
};
