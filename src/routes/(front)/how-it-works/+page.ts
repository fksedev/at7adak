import type { PageLoad } from './$types'

export type TutorialDto = {
	id: string
	slug: string
	titleEn: string
	titleAr: string
	durationSeconds: number | null
	videoUrl: string
	thumbnailUrl: string | null
	sortOrder: number
	placements: string[]
}

/** Soft-launch API (same origin as app). Override later via CDN if needed. */
const API_BASE = 'https://dev.at7adak.com'

export const load: PageLoad = async ({ fetch }) => {
	let tutorials: TutorialDto[] = []
	try {
		const res = await fetch(`${API_BASE}/api/v1/tutorials`)
		if (res.ok) {
			const data = await res.json()
			tutorials = Array.isArray(data) ? data : []
		}
	} catch {
		tutorials = []
	}
	return { tutorials }
}
