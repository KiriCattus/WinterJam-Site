import submissions from '$lib/server/submissions';
import type { SubmissionRequest } from '$lib/submissions';
import { CURRENT_JAM, formatUtcDate, isWindowOpen } from '$lib/jamSchedule';
import { error, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

function getField(data: FormData, name: string, required = true, maxLength = 256): string | undefined {
	const value = data.get(name);
	if (required && !value) throw error(400, `Missing ${name}`);
	if (value && typeof value !== 'string') throw error(400, `Invalid ${name}`);
	if (value && value.length > maxLength) throw error(400, `Invalid ${name}`);
	return value as string;
}

export const actions = {
	default: async (event) => {
		const now = new Date();
		const timestamp = now.getTime();

		if (!isWindowOpen(CURRENT_JAM.submissions, timestamp)) {
			if (timestamp >= CURRENT_JAM.submissions.end) {
				throw error(401, 'The submissions window has passed.');
			}
			throw error(
				401,
				`The submissions window has not opened yet. It opens on ${formatUtcDate(CURRENT_JAM.submissions.start)} UTC.`
			);
		}

		const data = await event.request.formData();
		const submission: SubmissionRequest = {
			year: CURRENT_JAM.year,
			name: getField(data, 'name')!,
			url: getField(data, 'url')!,
			source: getField(data, 'source')!,
			contact: getField(data, 'contact')!,
			teamMembers: getField(data, 'members', false),
			modpackPermission: getField(data, 'modpack-permission', true, 10)! === 'on',
			feedback: getField(data, 'feedback', false, 1024),
			time: now
		};

		if (submission.feedback && submission.feedback.length >= 1024) {
			throw error(400, 'Feedback must be less than 1024 characters');
		}

		await submissions.putSubmission(submission, event.url.origin);
		return { success: true };
	}
} satisfies Actions;

export const load: PageServerLoad = async () => {
	if (!isWindowOpen(CURRENT_JAM.submissions)) throw redirect(303, '/');
};