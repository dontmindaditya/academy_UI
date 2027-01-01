export interface CertificateData {
    studentName: string;
    courseTitle: string;
    issuedAt: string;
    code: string;
}

export interface StudentCertificate
    extends CertificateData {
    id?: string;
    courseId?: string;
}

export interface CourseCertificateState {
    enabled: boolean;
    eligible: boolean;
    code: string | null;
}

export interface CertificateExport {
    course: string;
    name: string;
    code: string;
    issuedAt: string;
}

export interface CertificateVerification {
    academyName: string;
    certificate: CertificateData | null;
    logoId?: string | null;
}

export interface CertificateSettings {
    certificate: boolean;
}

export interface CertificateListData {
    academyName: string;
    certificates: StudentCertificate[];
}