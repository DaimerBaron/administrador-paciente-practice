

export type Patient = {
    id: string
    name: string
    caretaker: string
    email: string
    date: string
    symptoms: string
}

export type FormPatient = Omit<Patient, 'id'>;