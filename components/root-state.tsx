export interface RootState {
    user: { name: string; age: number } | null;
    videoUrl: string | null;
}