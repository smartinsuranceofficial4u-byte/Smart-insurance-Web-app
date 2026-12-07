export const categories = [
  { id: 'health', label: 'Health Insurance', description: 'Explore coverage for you and your family.', icon: 'heart' },
  { id: 'vehicle', label: 'Vehicle Insurance', description: 'Guidance for vehicle cover and renewals.', icon: 'car' },
];

export const services = [
  { id: 'individual-health', category: 'health', title: 'Individual health insurance', shortDescription: 'Compare options for medical cover suited to your needs.', details: ['Understand benefits, exclusions and waiting periods.', 'Get help comparing available policy options.'], icon: 'heart', imageAlt: 'Heart symbol representing individual health coverage' },
  { id: 'family-health', category: 'health', title: 'Family health insurance', shortDescription: 'Explore cover options designed for your household.', details: ['Review family floater and individual cover structures.', 'Discuss cover needs for each family member.'], icon: 'family', imageAlt: 'Family symbol representing health coverage' },
  { id: 'vehicle-insurance', category: 'vehicle', title: 'Vehicle insurance', shortDescription: 'Explore cover options for your vehicle.', details: ['Review policy terms and available cover options.', 'Get help comparing vehicle insurance policies.'], icon: 'car', imageAlt: 'Vehicle symbol representing vehicle insurance' },
  { id: 'renewal', category: 'vehicle', title: 'Renewal assistance', shortDescription: 'Get help reviewing a policy before renewal.', details: ['Check key policy details before renewing.', 'Discuss available options and next steps.'], icon: 'refresh', imageAlt: 'Renewal symbol representing policy assistance' },
];
