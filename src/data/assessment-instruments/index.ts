import {mmseInstrument} from './mmse';
import {mocaInstrument} from './moca';
import {aceIIIInstrument} from './ace-iii';
import {rudasInstrument} from './rudas';
import {qmciInstrument} from './qmci';
import {miniCogInstrument} from './mini-cog';
import type {AssessmentInstrument} from '@/types/assessment-instrument';
import type {CognitiveActivity} from '@/types/cognitive-activity';

export const assessmentInstruments: AssessmentInstrument[] = [
    mmseInstrument,
    mocaInstrument,
    aceIIIInstrument,
    rudasInstrument,
    qmciInstrument,
    miniCogInstrument,
];

// Convert assessment instruments to cognitive activities format
export const assessmentActivities: CognitiveActivity[] = assessmentInstruments.map((instrument) => ({
    id: `assessment-${instrument.id.toLowerCase()}`,
    title: instrument.name,
    description: instrument.description,
    image: instrument.image,
    duration: instrument.estimatedDuration,
    difficulty: 'Assessment',
    cognitiveAreas: instrument.domains.map(domain => {
        // Convert domain names to user-friendly labels
        switch (domain) {
            case 'orientation':
                return 'Orientation';
            case 'memory':
                return 'Memory';
            case 'attention':
                return 'Attention';
            case 'language':
                return 'Language';
            case 'visuospatial':
                return 'Visuospatial';
            case 'executive':
                return 'Executive Function';
            case 'praxis':
                return 'Praxis';
            case 'judgment':
                return 'Judgment';
            case 'abstraction':
                return 'Abstraction';
            case 'fluency':
                return 'Verbal Fluency';
            default:
                return (domain as string).charAt(0).toUpperCase() + (domain as string).slice(1);
        }
    }),
    materials: instrument.materials,
    steps: [],
    benefits: instrument.benefits,
    tips: instrument.tips,
    instructions: [instrument.instructions],
    gameType: 'assessment-instrument',
    gameUrl: `/assessment/${instrument.id.toLowerCase()}`,
    isInstrument: true,
    instrumentType: instrument.id,
}));

// Export individual instruments for direct access
export {
    mmseInstrument,
    mocaInstrument,
    aceIIIInstrument,
    rudasInstrument,
    qmciInstrument,
    miniCogInstrument,
};