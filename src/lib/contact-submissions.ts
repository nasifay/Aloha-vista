import { type ObjectId, type OptionalId } from 'mongodb';
import { getMongoDb } from '@/lib/mongodb';
import { type ContactFormValues } from './contact-schema';

export type ContactSubmission = ContactFormValues & {
    _id: ObjectId;
    status: 'pending' | 'reviewed' | 'responded' | 'archived';
    createdAt: Date;
    updatedAt: Date;
};

export type ContactSubmissionInsert = OptionalId<
    Omit<ContactSubmission, 'createdAt' | 'updatedAt'>
> & {
    createdAt?: Date;
    updatedAt?: Date;
};

const COLLECTION = 'contact_submissions';

export async function getContactSubmissionsCollection() {
    const db = await getMongoDb();
    return db.collection<ContactSubmissionInsert>(COLLECTION);
}

export async function createContactSubmission(data: ContactFormValues) {
    const collection = await getContactSubmissionsCollection();
    const now = new Date();

    return collection.insertOne({
        ...data,
        email: data.email.toLowerCase(),
        status: 'pending',
        createdAt: now,
        updatedAt: now,
    });
}

export async function listContactSubmissions(limit = 200) {
    const collection = await getContactSubmissionsCollection();
    return collection
        .find({})
        .sort({ createdAt: -1 })
        .limit(limit)
        .toArray();
}

export async function getContactSubmission(id: string | ObjectId) {
    const { ObjectId } = await import('mongodb');
    const collection = await getContactSubmissionsCollection();
    return collection.findOne({ _id: typeof id === 'string' ? new ObjectId(id) : id });
}

export async function updateContactSubmissionStatus(
    id: string | ObjectId,
    status: ContactSubmission['status']
) {
    const { ObjectId } = await import('mongodb');
    const collection = await getContactSubmissionsCollection();
    return collection.updateOne(
        { _id: typeof id === 'string' ? new ObjectId(id) : id },
        {
            $set: {
                status,
                updatedAt: new Date()
            }
        }
    );
}
