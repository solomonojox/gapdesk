export interface issueCategoryType {
    CategoryName: string;
}

export interface issueCategoryEditType {
    issueCategoryId: number;
    name: string;
}

export interface issueCategoryListType extends issueCategoryType {
    issueCategoryId: number;
    issueTypes: any;
    name: string;
}