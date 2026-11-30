<script lang="ts">
	import { Download, FrontHeader, FrontFooter, SeoSite, Icon } from '$lib/front'
	import type { PageData } from './$types'

	let { data }: { data: PageData } = $props()
	let lang = $state<'en' | 'ar'>('en')
	let playingId = $state<string | null>(null)

	function formatDuration(sec: number | null | undefined): string {
		if (sec == null || sec <= 0) return ''
		const m = Math.floor(sec / 60)
		const s = sec % 60
		return `${m}:${s.toString().padStart(2, '0')}`
	}
</script>

<SeoSite
	title="How AT7ADAK Works – Tutorial Videos"
	description="Watch short AT7ADAK tutorial videos: create an account, deposit and withdraw with Whish, open challenges, match room, submit results, and disputes."
/>

<div class="relative min-h-screen overflow-x-hidden">
	<div
		class="pointer-events-none absolute inset-x-0 top-0 h-[min(70vh,640px)] bg-[url('/assets/hero-bg.webp')] bg-cover bg-center opacity-45"
	></div>
	<div
		class="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black via-black/75 to-transparent"
	></div>
	<div
		class="pointer-events-none absolute inset-x-0 top-[45vh] h-40 bg-linear-to-b from-transparent to-black"
	></div>

	<div class="relative">
		<FrontHeader active="how" />

		<section class="container pt-6 pb-8 md:pt-14 md:pb-10 text-center">
			<h1 class="font-hero font-bold italic text-4xl sm:text-5xl md:text-7xl leading-none">
				HOW IT <span class="text-green">WORKS</span>
			</h1>
			<p class="mt-4 text-white/75 text-sm sm:text-base md:text-lg max-w-xl mx-auto px-1">
				{#if lang === 'ar'}
					فيديوهات قصيرة — نفس دروس التطبيق.
				{:else}
					Short tutorial videos — the same ones as in the app.
				{/if}
			</p>
		</section>

		{#if data.tutorials?.length}
			<section class="container pb-14" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
				<div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
					<div class="text-center sm:text-start">
						<h2 class="font-hero font-bold italic text-3xl md:text-4xl leading-none">
							{#if lang === 'ar'}
								شاهد <span class="text-green">كيف يعمل</span>
							{:else}
								WATCH <span class="text-green">HOW IT WORKS</span>
							{/if}
						</h2>
						<p class="mt-2 text-white/70 text-sm max-w-xl">
							{#if lang === 'ar'}
								فيديوهات قصيرة داخل التطبيق وعلى الموقع — بدون زيادة حجم التحميل.
							{:else}
								Short in-app tutorials (same videos as the app). Streamed — not inside the APK.
							{/if}
						</p>
					</div>
					<div class="flex gap-1 bg-white/5 rounded-xl p-1 self-center sm:self-auto">
						<button
							type="button"
							class="px-3 py-1.5 rounded-lg text-xs font-bold {lang === 'en'
								? 'bg-green text-black'
								: 'text-white/70'}"
							onclick={() => (lang = 'en')}>EN</button
						>
						<button
							type="button"
							class="px-3 py-1.5 rounded-lg text-xs font-bold {lang === 'ar'
								? 'bg-green text-black'
								: 'text-white/70'}"
							onclick={() => (lang = 'ar')}>AR</button
						>
					</div>
				</div>
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					{#each data.tutorials as t (t.id)}
						<article
							class="rounded-2xl border border-white/10 bg-[#0c151e]/85 overflow-hidden flex flex-col"
						>
							<div class="aspect-[9/16] max-h-72 bg-black relative">
								{#if playingId === t.id}
									<video
										class="absolute inset-0 w-full h-full object-contain bg-black"
										controls
										playsinline
										autoplay
										preload="metadata"
										poster={t.thumbnailUrl ?? undefined}
										src={t.videoUrl}
									>
										<track kind="captions" />
									</video>
								{:else}
									{#if t.thumbnailUrl}
										<img
											src={t.thumbnailUrl}
											alt=""
											class="absolute inset-0 w-full h-full object-cover opacity-90"
										/>
									{/if}
									<button
										type="button"
										class="absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/20 trans"
										onclick={() => (playingId = t.id)}
										aria-label="Play"
									>
										<span
											class="size-14 rounded-full bg-green text-black flex items-center justify-center shadow-lg"
										>
											<Icon name="mdi:play" size={32} />
										</span>
									</button>
								{/if}
							</div>
							<div class="p-3 space-y-1">
								<h3 class="font-semibold text-sm leading-snug">
									{lang === 'ar' ? t.titleAr : t.titleEn}
								</h3>
								{#if t.durationSeconds}
									<p class="text-xs text-white/50">{formatDuration(t.durationSeconds)}</p>
								{/if}
							</div>
						</article>
					{/each}
				</div>
			</section>
		{:else}
			<section class="container pb-14 text-center text-white/60 text-sm">
				Tutorial videos will appear here shortly.
			</section>
		{/if}

		<section class="container pb-14">
			<div
				class="rounded-2xl border border-red/35 bg-red/10 p-6 md:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
			>
				<div class="space-y-2 text-center lg:text-left">
					<div class="font-hero font-bold italic text-3xl md:text-4xl leading-none">
						READY FOR THE <span class="text-green">CHALLENGE?</span>
					</div>
					<p class="text-white/75">Download AT7ADAK now and start playing.</p>
					<p class="text-xs text-white/50">18+ only. Terms apply.</p>
				</div>
				<div class="shrink-0">
					<Download size="lg" className="py-0 px-0" apk={data.apk} />
					<div class="text-center mt-2 space-y-1">
						<a href="/download" class="text-sm text-green hover:underline underline-offset-4">
							Full download & install guide →
						</a>
					</div>
				</div>
			</div>
		</section>

		<FrontFooter />
	</div>
</div>
