
export interface Fee {
    ID: number;
    FeeType?: string;
    FeeRate?: number;
    EffectiveDate?: Date;
}

export interface FeeNoID {
    FeeType?: string;
    FeeRate?: number;
    EffectiveDate?: Date;
}
