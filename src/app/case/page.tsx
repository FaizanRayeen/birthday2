import { redirect } from 'next/navigation';
import { CaseExperience } from '@/components/CaseExperience';
import {
  HER_PHOTOS_DATA,
  OUR_PHOTOS_DATA,
  VIDEO_CLUES_DATA,
  readOriginalBirthdayMessage,
} from '@/lib/assets';
import { getVerifiedServerSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function CasePage() {
  const session = await getVerifiedServerSession();
  if (!session) {
    redirect('/');
  }

  const birthdayMessage = readOriginalBirthdayMessage();

  return (
    <CaseExperience
      herPhotos={HER_PHOTOS_DATA}
      ourPhotos={OUR_PHOTOS_DATA}
      videos={VIDEO_CLUES_DATA}
      birthdayMessage={birthdayMessage}
      boardUrl="/api/media/board/evidence_board.png"
    />
  );
}

