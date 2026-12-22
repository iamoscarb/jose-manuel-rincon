export type TVKey = 'all' | 'series' | 'novelas';
export type TVTitles = 'Todo' | 'Series' | 'Novelas';

export interface TVTypes {
    title: TVTitles;
    key: TVKey;
}