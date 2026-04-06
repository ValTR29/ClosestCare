import { useMemo } from 'react';
import { useLocale } from 'next-intl';
import { PhysicalActivity } from '@/types/physical-activity';
import { physicalActivities } from '@/data/physical-activities';

// Import the message files directly
import enMessages from '@/../messages/en.json';
import ptBRMessages from '@/../messages/pt-BR.json';
import ptPTMessages from '@/../messages/pt-PT.json';

/**
 * Hook to get physical activities with translations applied
 */
export function useTranslatedActivities(): PhysicalActivity[] {
  const locale = useLocale();

  return useMemo(() => {
    // Get the right messages based on locale
    const messages = locale === 'pt-BR' ? ptBRMessages : locale === 'pt-PT' ? ptPTMessages : enMessages;
    const physicalMessages = messages.physical as any;

    return physicalActivities.map((activity) => {
    const activityKey = `activity${activity.id}`;

    try {
      // Access translations directly from messages
      const activityTranslations = physicalMessages?.activities?.[activityKey];

      if (!activityTranslations) {
        // No translation available, return original
        return activity;
      }

      // Return activity with translated fields
      const translatedActivity: PhysicalActivity = {
        ...activity,
        title: activityTranslations.title || activity.title,
        description: activityTranslations.description || activity.description,
        longDescription: activityTranslations.longDescription || activity.longDescription,
        benefits: Array.isArray(activityTranslations.benefits) ? activityTranslations.benefits : activity.benefits,
        focusAreas: Array.isArray(activityTranslations.focusAreas) ? activityTranslations.focusAreas : activity.focusAreas,
        safetyTips: Array.isArray(activityTranslations.safetyTips) ? activityTranslations.safetyTips : activity.safetyTips,
      };

      return translatedActivity;
    } catch (error) {
      // If translation fails, return original
      console.error(`Failed to translate activity ${activity.id}:`, error);
      return activity;
    }
    });
  }, [locale]); // Re-compute only when locale changes
}
