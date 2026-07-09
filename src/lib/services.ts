export interface Service {
  slug: string;
  title: string;
  tagline: string;
  descriptionShort: string;
  image: string;
  tag: string;
  highlights: string[];
  benefits: string[];
  treatmentApproach: string;
  duration: string;
  sessions: string;
}

export const services: Service[] = [
  {
    slug: 'frozen-shoulder',
    title: 'Frozen Shoulder Treatment',
    tagline: 'Restore Full Shoulder Mobility',
    descriptionShort: 'Specialized mobilization and therapeutic exercises to restore full shoulder range of motion and eliminate chronic stiffness.',
    image: 'https://images.pexels.com/photos/7659740/pexels-photo-7659740.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Orthopaedic',
    highlights: [
      'Adhesive Capsulitis Specialist',
      'Manual Therapy Techniques',
      'Progressive Mobilization',
      'Pain-Free Movement Restoration',
    ],
    benefits: [
      'Regain full range of motion',
      'Reduce pain and inflammation',
      'Return to daily activities without limitation',
      'Prevent recurring stiffness',
    ],
    treatmentApproach: 'Our frozen shoulder treatment begins with a comprehensive assessment of your shoulder mobility and pain patterns. We use a combination of joint mobilization, stretching exercises, and progressive resistance training to break through the stiffness. Each session is tailored to your current stage of frozen shoulder—freezing, frozen, or thawing—to maximize results and minimize discomfort.',
    duration: '45-60 minutes per session',
    sessions: '12-24 sessions recommended',
  },
  {
    slug: 'back-pain',
    title: 'Back Pain Treatment',
    tagline: 'Evidence-Based Spinal Therapy',
    descriptionShort: 'Evidence-based spinal therapy combining manual therapy, postural correction, and targeted strengthening programs.',
    image: 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Spine',
    highlights: [
      'Comprehensive Spine Assessment',
      'Core Stabilization Programs',
      'Postural Correction',
      'Non-Surgical Approach',
    ],
    benefits: [
      'Eliminate chronic back pain',
      'Strengthen core muscles',
      'Improve posture for long-term relief',
      'Return to work and activities pain-free',
    ],
    treatmentApproach: 'Our back pain program addresses the root cause, not just symptoms. We begin with a detailed spinal assessment including posture analysis and movement screening. Treatment combines hands-on manual therapy with a progressive exercise program designed to strengthen your core, improve flexibility, and correct postural imbalances. We also provide ergonomic guidance for your workplace and daily activities.',
    duration: '45-60 minutes per session',
    sessions: '8-16 sessions recommended',
  },
  {
    slug: 'neck-pain',
    title: 'Neck Pain Treatment',
    tagline: 'Advanced Cervical Spine Therapy',
    descriptionShort: 'Advanced cervical spine therapy addressing disc problems, muscle tension, and postural imbalances causing neck pain.',
    image: 'https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Cervical',
    highlights: [
      'Cervical Spine Specialist',
      'Disc Problem Management',
      'Tech-Neck Treatment',
      'Headache Relief Program',
    ],
    benefits: [
      'Relieve neck tension and stiffness',
      'Reduce associated headaches',
      'Improve neck mobility',
      'Correct forward head posture',
    ],
    treatmentApproach: 'Modern lifestyles with prolonged screen time have made neck pain increasingly common. Our cervical spine specialists address muscle tension, joint stiffness, and disc issues through gentle mobilization, soft tissue release, and targeted stretching. We also focus on posture correction and provide strategies to prevent pain from returning during your daily activities.',
    duration: '30-45 minutes per session',
    sessions: '6-12 sessions recommended',
  },
  {
    slug: 'sports-injury',
    title: 'Sports Injury Rehabilitation',
    tagline: 'Return to Peak Performance',
    descriptionShort: 'High-performance recovery programs for athletes with ACL injuries, muscle tears, and sport-specific rehabilitation needs.',
    image: 'https://images.pexels.com/photos/6740747/pexels-photo-6740747.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Sports',
    highlights: [
      'Sports-Specific Rehabilitation',
      'ACL & Ligament Recovery',
      'Return-to-Sport Testing',
      'Performance Enhancement',
    ],
    benefits: [
      'Faster return to your sport',
      'Prevent re-injury',
      'Improve athletic performance',
      'Build strength and resilience',
    ],
    treatmentApproach: 'Our sports rehabilitation program is designed for athletes of all levels. We understand the urgency to return to play safely. Our approach progresses through phases: acute management, mobility restoration, strength rebuilding, sport-specific training, and finally return-to-sport testing. We work closely with your coach or team to ensure seamless reintegration.',
    duration: '60-90 minutes per session',
    sessions: '12-36 sessions based on injury severity',
  },
  {
    slug: 'post-surgery',
    title: 'Post-Surgery Rehabilitation',
    tagline: 'Structured Recovery Protocols',
    descriptionShort: 'Structured recovery protocols following joint replacements, spinal surgeries, and other orthopaedic procedures.',
    image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Recovery',
    highlights: [
      'Post-Operative Protocols',
      'Joint Replacement Recovery',
      'Spinal Surgery Rehab',
      'Functional Independence',
    ],
    benefits: [
      'Optimize surgical outcomes',
      'Regain mobility faster',
      'Reduce scar tissue formation',
      'Return to independent living',
    ],
    treatmentApproach: 'Post-surgical rehabilitation is critical for maximizing the benefits of your surgery. We follow evidence-based protocols tailored to your specific procedure, whether it\'s a knee replacement, hip replacement, spinal surgery, or rotator cuff repair. Our team coordinates with your surgeon to ensure alignment with post-operative restrictions and recovery milestones.',
    duration: '45-60 minutes per session',
    sessions: 'Based on surgeon recommendations',
  },
  {
    slug: 'arthritis',
    title: 'Arthritis Management',
    tagline: 'Maintain an Active Lifestyle',
    descriptionShort: 'Pain management and functional rehabilitation for rheumatoid and osteoarthritis patients to maintain an active lifestyle.',
    image: 'https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Rheumatology',
    highlights: [
      'RA & OA Management',
      'Joint Protection Techniques',
      'Pain Relief Strategies',
      'Functional Independence',
    ],
    benefits: [
      'Reduce joint pain and stiffness',
      'Maintain joint mobility',
      'Learn joint protection techniques',
      'Continue doing what you love',
    ],
    treatmentApproach: 'Living with arthritis doesn\'t mean giving up your active lifestyle. Our arthritis management program combines gentle joint mobilization, strengthening exercises, and pain relief modalities like heat therapy and ultrasound. We teach you joint protection techniques and provide home exercise programs to maintain your progress between sessions.',
    duration: '30-45 minutes per session',
    sessions: 'Ongoing maintenance recommended',
  },
  {
    slug: 'stroke-rehab',
    title: 'Stroke Rehabilitation',
    tagline: 'Rebuild Movement & Independence',
    descriptionShort: 'Neurological rehabilitation programs focusing on motor function recovery, balance, and return to independence post-stroke.',
    image: 'https://images.pexels.com/photos/8376298/pexels-photo-8376298.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Neurology',
    highlights: [
      'Neurological Rehabilitation',
      'Motor Function Recovery',
      'Balance & Coordination',
      'Activities of Daily Living',
    ],
    benefits: [
      'Regain motor control',
      'Improve balance and walking',
      'Restore independence in daily tasks',
      'Maximize brain plasticity',
    ],
    treatmentApproach: 'Stroke rehabilitation requires specialized neurological expertise. Our program leverages neuroplasticity—the brain\'s ability to rewire itself—through repetitive, task-specific training. We focus on regaining arm and leg function, improving balance, and relearning daily activities like walking, dressing, and eating. Family involvement is encouraged for carryover at home.',
    duration: '45-90 minutes per session',
    sessions: 'Intensive program recommended',
  },
  {
    slug: 'parkinsons',
    title: "Parkinson's Disease Rehab",
    tagline: 'Move Better, Live Better',
    descriptionShort: "LSVT BIG and specialized physiotherapy to improve movement, reduce rigidity, and enhance quality of life for Parkinson's patients.",
    image: 'https://images.pexels.com/photos/7659734/pexels-photo-7659734.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Neurology',
    highlights: [
      'LSVT BIG Certified',
      'Movement Disorder Specialist',
      'Balance Training',
      'Freezing Management',
    ],
    benefits: [
      'Improve amplitude of movement',
      'Reduce rigidity and bradykinesia',
      'Prevent falls through balance training',
      'Maintain independence longer',
    ],
    treatmentApproach: 'Our Parkinson\'s program incorporates LSVT BIG principles—exercises designed to recalibrate movement perception and encourage bigger, faster movements that counter the disease\'s tendency toward small, shuffling motions. We also address freezing episodes, postural instability, and functional mobility. Consistent practice and high-intensity effort yield the best outcomes.',
    duration: '60 minutes per session',
    sessions: '16 sessions intensive program, then maintenance',
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
