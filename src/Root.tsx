import React from 'react';
import { Composition } from 'remotion';
import { MathShowcase } from './MathShowcase';
import { loadLocalFonts } from './fonts';
import {
  SpellingLesson,
  TRANSITION_FRAMES,
  getSeasonDuration,
  splitWordsIntoSeasons,
} from './projects/spelling/SpellingLesson';
import { SpellingLessonProps } from './projects/spelling/types';

loadLocalFonts();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MathShowcase"
        component={MathShowcase}
        // 30 fps * 27.2 seconds = 816 frames (synced to voiceover durations)
        durationInFrames={816}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: 'آموزش ضرب با انیمیشن',
          subtitle: 'ریاضی سوم ابتدایی • نسخه دمو Remotion',
          factorA: 3,
          factorB: 4,
          designerName: 'ساخته‌شده با Remotion',
        }}
      />

      <Composition
        id="SpellingLesson"
        component={SpellingLesson}
        durationInFrames={1122}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={({ props }: { props: SpellingLessonProps }) => {
          const chunks = splitWordsIntoSeasons(props.words);
          const total =
            chunks.reduce((sum, c) => sum + getSeasonDuration(c.length), 0) -
            (chunks.length - 1) * TRANSITION_FRAMES;
          return { durationInFrames: Math.max(90, total) };
        }}
        defaultProps={{
          lessonTitle: 'املای چهار فصل',
          words: [
            // بهار (۴ کلمه اول - بارش شکوفه)
            { word: 'شکوفه', highlightIndex: 0 },
            { word: 'طراوت', highlightIndex: 0 },
            { word: 'سبزه', highlightIndex: 2 },
            { word: 'خورشید', highlightIndex: 3 },
            // تابستان (۴ کلمه دوم - پرتاب میوه‌های تابستانی)
            { word: 'صداقت', highlightIndex: 0 },
            { word: 'حرارت', highlightIndex: 0 },
            { word: 'مزرعه', highlightIndex: 3 },
            { word: 'هندوانه', highlightIndex: 0 },
            // پاییز (۴ کلمه سوم - بارش برگ‌های زرد)
            { word: 'پاییز', highlightIndex: 4 },
            { word: 'خزان', highlightIndex: 0 },
            { word: 'توفان', highlightIndex: 0 },
            { word: 'محبت', highlightIndex: 1 },
            // زمستان (۴ کلمه چهارم - بارش دانه‌های برف)
            { word: 'زمستان', highlightIndex: 0 },
            { word: 'برفی', highlightIndex: 2 },
            { word: 'سردسیر', highlightIndex: 3 },
            { word: 'ذخیره', highlightIndex: 0 },
          ],
        }}
      />
    </>
  );
};
