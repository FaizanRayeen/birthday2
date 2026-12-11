import fs from 'node:fs';
import path from 'node:path';

export interface PhotoClue {
  id: string;
  filename: string;
  url: string;
  label: string;
  caption: string;
  note: string;
  focusY?: string;
  landscape?: boolean;
}

export interface VideoClue {
  id: string;
  filename: string;
  url: string;
  evidenceTag: string;
  title: string;
  intro: string;
  durationLabel: string;
}

export const HER_PHOTOS_DATA: PhotoClue[] = [
  {
    id: 'HER-01',
    filename: 'primaryprofilephoto.jpg',
    url: '/api/media/photos-her/primaryprofilephoto.jpg',
    label: 'PRIMARY PROFILE',
    caption: 'Prime Suspect — Undercover & Unstoppable',
    note: 'Suspect spotted in disguise. Still stole the heart.',
    focusY: '24%',
  },
  {
    id: 'HER-02',
    filename: '136a1eed-4a9b-4c8d-b0fc-ba4a6a746614.jpg',
    url: '/api/media/photos-her/136a1eed-4a9b-4c8d-b0fc-ba4a6a746614.jpg',
    label: 'EXHIBIT A',
    caption: 'A smile that makes everything better.',
    note: 'Immediate heart-rate spike recorded on sight.',
    focusY: '20%',
  },
  {
    id: 'HER-03',
    filename: '249b2d02-99fd-4f1a-aebf-39a3e4b75505.jpg',
    url: '/api/media/photos-her/249b2d02-99fd-4f1a-aebf-39a3e4b75505.jpg',
    label: 'EXHIBIT B',
    caption: 'A heart filled with love and warmth.',
    note: 'Suspiciously graceful even without trying.',
    focusY: '20%',
  },
  {
    id: 'HER-04',
    filename: '2e7d13f6-58d5-4f7b-ab65-693f0a19654d.jpg',
    url: '/api/media/photos-her/2e7d13f6-58d5-4f7b-ab65-693f0a19654d.jpg',
    label: 'EXHIBIT C',
    caption: "A nature that's impossible not to adore.",
    note: 'Soft bachpana energy — highly contagious.',
    focusY: '22%',
  },
  {
    id: 'HER-05',
    filename: '30c4fe2d-3bfb-4b8d-bb64-6b0692bbe69b.jpg',
    url: '/api/media/photos-her/30c4fe2d-3bfb-4b8d-bb64-6b0692bbe69b.jpg',
    label: 'EXHIBIT D',
    caption: 'The ability to make ordinary moments feel special.',
    note: 'Captured under fairy lights. Case getting weaker.',
    focusY: '22%',
  },
  {
    id: 'HER-06',
    filename: '892506a8-fabf-405c-acc2-6c2f5c0650c6.jpg',
    url: '/api/media/photos-her/892506a8-fabf-405c-acc2-6c2f5c0650c6.jpg',
    label: 'EXHIBIT E',
    caption: 'Too beautiful to be described in words.',
    note: 'Detective forgot his interrogation questions.',
    focusY: '20%',
  },
  {
    id: 'HER-07',
    filename: '3d9a6982-73d9-4177-806b-1ead236e5dd1.jpg',
    url: '/api/media/photos-her/3d9a6982-73d9-4177-806b-1ead236e5dd1.jpg',
    label: 'CLUE #07',
    caption: 'Quiet charm that steals attention effortlessly.',
    note: 'No alibi can explain this level of cuteness.',
    focusY: '22%',
  },
  {
    id: 'HER-08',
    filename: '3f74bc4c-099c-4b81-a426-7a3f6aaff0c3.jpg',
    url: '/api/media/photos-her/3f74bc4c-099c-4b81-a426-7a3f6aaff0c3.jpg',
    label: 'CLUE #08',
    caption: 'That innocent look before making Mr. Plum smile.',
    note: 'Classified: Pure warmth.',
    focusY: '22%',
  },
  {
    id: 'HER-09',
    filename: '9ed9a158-b726-46ac-aa1f-b23e2ec88d73.jpg',
    url: '/api/media/photos-her/9ed9a158-b726-46ac-aa1f-b23e2ec88d73.jpg',
    label: 'CLUE #09',
    caption: 'Officially 18+, bachpana still lifetime valid.',
    note: 'Evidence of permanent childhood subscription.',
    focusY: '24%',
  },
  {
    id: 'HER-10',
    filename: '4e8f2d66-b2c2-433b-a961-66191c6ea05b.jpg',
    url: '/api/media/photos-her/4e8f2d66-b2c2-433b-a961-66191c6ea05b.jpg',
    label: 'CLUE #10',
    caption: 'Casual days, still effortlessly adorable.',
    note: 'Even off-duty, suspect remains dangerous.',
    focusY: '22%',
  },
  {
    id: 'HER-11',
    filename: 'ba88dc6d-69ce-4323-be20-647327c6dae7.jpg',
    url: '/api/media/photos-her/ba88dc6d-69ce-4323-be20-647327c6dae7.jpg',
    label: 'CLUE #11',
    caption: 'Always caring, even from miles away.',
    note: 'Case notes: Detective has zero defense left.',
    focusY: '26%',
  },
];

export const OUR_PHOTOS_DATA: PhotoClue[] = [
  {
    id: 'OUR-01',
    filename: '1f405749-7765-4aab-ae96-4ad9f5a97be7.jpg',
    url: '/api/media/photos-our/1f405749-7765-4aab-ae96-4ad9f5a97be7.jpg',
    label: 'TIMELINE 01 — GHAR WALA CHAPTER',
    caption: 'Where the story turned unforgettable.',
    note: 'The suspect and the detective share a history.',
    focusY: '20%',
  },
  {
    id: 'OUR-02',
    filename: '3393fc8c-02f2-4bf7-b946-9457b40fe884.jpg',
    url: '/api/media/photos-our/3393fc8c-02f2-4bf7-b946-9457b40fe884.jpg',
    label: 'TIMELINE 02 — MATCHING VIBES',
    caption: 'Standing together through every misunderstanding.',
    note: 'Evidence getting very personal now.',
    focusY: '24%',
  },
  {
    id: 'OUR-03',
    filename: '0454d74a-68ee-40e7-a502-0a8714691f8d.jpg',
    url: '/api/media/photos-our/0454d74a-68ee-40e7-a502-0a8714691f8d.jpg',
    label: 'TIMELINE 03 — SAFE PLACE',
    caption: 'Ordinary moments that became priceless memories.',
    note: 'Exhibit confirms complete emotional compromise.',
    focusY: '28%',
  },
  {
    id: 'OUR-04',
    filename: '16918c7f-8e87-48bd-a74d-4c54ac50c120.jpg',
    url: '/api/media/photos-our/16918c7f-8e87-48bd-a74d-4c54ac50c120.jpg',
    label: 'TIMELINE 04 — FESTIVE LIGHTS',
    caption: 'Smiles brighter than every light in the frame.',
    note: 'Widescreen evidence — impossible to crop out.',
    focusY: '25%',
    landscape: true,
  },
  {
    id: 'OUR-05',
    filename: 'aeb35dce-dce2-46ab-a701-636b0c4e51bc.jpg',
    url: '/api/media/photos-our/aeb35dce-dce2-46ab-a701-636b0c4e51bc.jpg',
    label: 'TIMELINE 05 — CELEBRATION',
    caption: 'Walking side by side and proud of each other.',
    note: 'Detective spotted smiling in active evidence.',
    focusY: '22%',
  },
  {
    id: 'OUR-06',
    filename: 'forverframephoto.jpg',
    url: '/api/media/photos-our/forverframephoto.jpg',
    label: 'TIMELINE 06 — FOREVER FRAME',
    caption: 'A partnership built to last through every chapter.',
    note: 'Strongest alibi: They belong together.',
    focusY: '20%',
  },
  {
    id: 'OUR-07',
    filename: 'b64af953-fc4e-451c-940d-71cdebdeaaed.jpg',
    url: '/api/media/photos-our/b64af953-fc4e-451c-940d-71cdebdeaaed.jpg',
    label: 'TIMELINE 07 — TWILIGHT CONFESSION',
    caption: 'Even after distance, every moment lives in the heart.',
    note: 'Final photographic clue before verdict.',
    focusY: '24%',
  },
];

export const VIDEO_CLUES_DATA: VideoClue[] = [
  {
    id: 'VID-01',
    filename: 'case_teaser.mp4',
    url: '/api/media/videos/case_teaser.mp4',
    evidenceTag: 'EVIDENCE 001 — THE INITIAL WARNING',
    title: 'Case File Opened',
    intro: 'A classified alert drops. Something priceless has gone missing, and the investigation is about to begin.',
    durationLabel: '0:06',
  },
  {
    id: 'VID-02',
    filename: 'heart_theft_investigation.mp4',
    url: '/api/media/videos/heart_theft_investigation.mp4',
    evidenceTag: 'EVIDENCE 002 — THE INVESTIGATION',
    title: 'Full Suspect & Clue Breakdown',
    intro: 'Follow the dossier, photographic exhibits, surveillance clips, and the moment the detective realizes he never stood a chance.',
    durationLabel: '0:41',
  },
  {
    id: 'VID-03',
    filename: 'birthday_finale.mp4',
    url: '/api/media/videos/birthday_finale.mp4',
    evidenceTag: 'FINAL EVIDENCE — THE BIRTHDAY REVEAL',
    title: 'Case Closed, Heart Kept Forever',
    intro: 'Once the verdict is sealed, the dark case file gives way to what this entire investigation was truly made for.',
    durationLabel: '0:14',
  },
];

export const ALLOWED_MEDIA_CATEGORIES: Record<string, Set<string>> = {
  'photos-her': new Set(HER_PHOTOS_DATA.map((p) => p.filename)),
  'photos-our': new Set(OUR_PHOTOS_DATA.map((p) => p.filename)),
  videos: new Set(VIDEO_CLUES_DATA.map((v) => v.filename)),
  board: new Set(['evidence_board.png']),
  sfx: new Set([
    'camera_flash.wav',
    'chime_reveal.wav',
    'detective_ping.wav',
    'paper_slide.wav',
    'stamp_thud.wav',
    'suspense_drone.wav',
    'typewriter_tick.wav',
  ]),
};

export function readOriginalBirthdayMessage(): string {
  const msgPath = path.join(process.cwd(), 'private-assets', 'message', 'birthday_message.txt');
  return fs.readFileSync(msgPath, 'utf8');
}

