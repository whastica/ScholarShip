import type { Scholarship, ScholarshipFilters, University } from '../interfaces';

// Mock universities data
const mockUniversities: Record<string, University> = {
  'uni-1': {
    id: 'uni-1',
    name: 'Tech University',
    email: 'scholarships@techuni.edu',
    country: 'United States',
    city: 'Boston',
    website: 'https://techuni.edu',
    logo: 'https://via.placeholder.com/150/0284c7/ffffff?text=TU',
    description: 'Leading technology university focused on innovation and research excellence',
    ranking: 15,
    createdAt: '2024-01-01',
  },
  'uni-2': {
    id: 'uni-2',
    name: 'Global Business School',
    email: 'admissions@gbs.edu',
    country: 'United Kingdom',
    city: 'London',
    website: 'https://gbs.edu',
    logo: 'https://via.placeholder.com/150/7c3aed/ffffff?text=GBS',
    description: 'Premier business school with global recognition and industry partnerships',
    ranking: 8,
    createdAt: '2024-01-01',
  },
  'uni-3': {
    id: 'uni-3',
    name: 'Innovation Institute',
    email: 'info@innovationinst.edu',
    country: 'Canada',
    city: 'Toronto',
    website: 'https://innovationinst.edu',
    logo: 'https://via.placeholder.com/150/dc2626/ffffff?text=II',
    description: 'Innovation-focused institution driving technological advancement',
    ranking: 12,
    createdAt: '2024-01-01',
  },
  'uni-4': {
    id: 'uni-4',
    name: 'Athletic University',
    email: 'sports@athleticuni.edu',
    country: 'Australia',
    city: 'Sydney',
    website: 'https://athleticuni.edu',
    logo: 'https://via.placeholder.com/150/059669/ffffff?text=AU',
    description: 'Excellence in sports and academics, developing well-rounded athletes',
    ranking: 20,
    createdAt: '2024-01-01',
  },
  'uni-5': {
    id: 'uni-5',
    name: 'Research Institute Advanced',
    email: 'phd@researchinst.edu',
    country: 'Germany',
    city: 'Munich',
    website: 'https://researchinst.edu',
    logo: 'https://via.placeholder.com/150/ea580c/ffffff?text=RIA',
    description: 'Leading research institution with cutting-edge facilities and programs',
    ranking: 5,
    createdAt: '2024-01-01',
  },
  'uni-6': {
    id: 'uni-6',
    name: 'Arts & Culture Academy',
    email: 'admissions@artsacademy.edu',
    country: 'France',
    city: 'Paris',
    website: 'https://artsacademy.edu',
    logo: 'https://via.placeholder.com/150/9333ea/ffffff?text=ACA',
    description: 'Nurturing creative excellence in visual arts, music, and performing arts',
    ranking: 18,
    createdAt: '2024-01-01',
  },
};

// Mock scholarships data - Expandido con más variedad
const mockScholarships: Scholarship[] = [
  {
    id: 'sch-1',
    universityId: 'uni-1',
    university: mockUniversities['uni-1'],
    title: 'Excellence in Computer Science Scholarship',
    description: 'Full scholarship for outstanding students pursuing Computer Science degrees. This comprehensive scholarship covers tuition, accommodation, living expenses, and provides access to cutting-edge research facilities. Recipients will work alongside world-renowned faculty on groundbreaking AI and machine learning projects.',
    amount: 50000,
    currency: 'USD',
    deadline: '2025-03-31',
    requirements: [
      'Minimum GPA of 3.5 out of 4.0',
      'Two letters of recommendation from academic advisors or professors',
      'Personal statement (500-750 words) explaining career goals',
      'Proof of English proficiency (TOEFL 90+ or IELTS 7.0+)',
      'Portfolio of coding projects or GitHub repository',
    ],
    benefits: [
      'Full tuition coverage for 4 years',
      'Monthly stipend of $1,500 for living expenses',
      'On-campus accommodation with meal plan',
      'Comprehensive health insurance',
      'Access to research laboratories and computing facilities',
      'Conference travel funding up to $3,000 annually',
      'Internship placement assistance',
    ],
    category: 'merit',
    level: 'undergraduate',
    coverageType: 'full',
    numberOfAwards: 10,
    eligibleCountries: ['Colombia', 'Mexico', 'Argentina', 'Chile', 'Peru', 'Brazil'],
    minGPA: 3.5,
    fieldOfStudy: ['Computer Science', 'Software Engineering', 'Data Science', 'Artificial Intelligence'],
    imageUrl: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800',
    createdAt: '2024-11-01',
  },
  {
    id: 'sch-2',
    universityId: 'uni-2',
    university: mockUniversities['uni-2'],
    title: 'Global Leaders Scholarship',
    description: 'Scholarship for students with demonstrated leadership potential and community service experience. Designed for future business leaders who want to make a positive impact on society through innovative business practices and ethical leadership.',
    amount: 30000,
    currency: 'USD',
    deadline: '2025-04-15',
    requirements: [
      'Minimum GPA of 3.2 out of 4.0',
      'Evidence of leadership activities (team captain, club president, etc.)',
      'Community service record demonstrating 100+ hours of volunteer work',
      'Two letters of recommendation highlighting leadership qualities',
      'Video essay (3-5 minutes) on leadership vision',
    ],
    benefits: [
      'Partial tuition coverage (60%)',
      'Leadership development program with industry mentors',
      'Mentorship from successful alumni executives',
      'Networking events with corporate partners',
      'Priority internship placement at Fortune 500 companies',
      'Professional development workshops',
    ],
    category: 'merit',
    level: 'graduate',
    coverageType: 'partial',
    numberOfAwards: 25,
    eligibleCountries: ['All countries'],
    minGPA: 3.2,
    fieldOfStudy: ['Business Administration', 'Management', 'Public Policy', 'International Business'],
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
    createdAt: '2024-11-05',
  },
  {
    id: 'sch-3',
    universityId: 'uni-3',
    university: mockUniversities['uni-3'],
    title: 'STEM Women Excellence Award',
    description: 'Supporting exceptional women pursuing careers in Science, Technology, Engineering, and Mathematics. This scholarship aims to increase female representation in STEM fields and provide comprehensive support for academic and professional development.',
    amount: 40000,
    currency: 'USD',
    deadline: '2025-05-20',
    requirements: [
      'Female student applicant',
      'Minimum GPA of 3.6 out of 4.0',
      'STEM field of study enrollment',
      'Research proposal or technical portfolio',
      'Essay on women in STEM and personal aspirations',
      'Academic transcript and standardized test scores',
    ],
    benefits: [
      'Full tuition coverage for 4 years',
      'Research grant of $5,000 annually',
      'Conference attendance support',
      'Female mentorship program with industry leaders',
      'Networking with women in STEM community',
      'Career counseling and job placement assistance',
      'Summer research opportunities',
    ],
    category: 'merit',
    level: 'undergraduate',
    coverageType: 'full',
    numberOfAwards: 15,
    eligibleCountries: ['Colombia', 'Brazil', 'Mexico', 'Argentina', 'Chile', 'Peru'],
    minGPA: 3.6,
    fieldOfStudy: ['Engineering', 'Mathematics', 'Physics', 'Computer Science', 'Chemistry', 'Biology'],
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    createdAt: '2024-11-10',
  },
  {
    id: 'sch-4',
    universityId: 'uni-4',
    university: mockUniversities['uni-4'],
    title: 'Sports Excellence Scholarship',
    description: 'For student-athletes excelling in both academics and sports. This unique program recognizes that athletic achievement and academic excellence go hand-in-hand, providing comprehensive support for balanced development.',
    amount: 25000,
    currency: 'USD',
    deadline: '2025-02-28',
    requirements: [
      'Minimum GPA of 3.0 out of 4.0',
      'Athletic achievement documentation (medals, records, rankings)',
      'Coach recommendation letter',
      'Video portfolio of athletic performance (5-10 minutes)',
      'Medical clearance certificate',
      'Essay on balancing sports and academics',
    ],
    benefits: [
      'Partial tuition coverage (50%)',
      'Access to world-class training facilities',
      'Sports equipment and gear provided',
      'Athletic trainer and sports medicine support',
      'Nutrition counseling and meal plans',
      'Flexible class scheduling for training',
      'Travel support for competitions',
    ],
    category: 'sports',
    level: 'undergraduate',
    coverageType: 'partial',
    numberOfAwards: 30,
    eligibleCountries: ['All countries'],
    minGPA: 3.0,
    fieldOfStudy: ['Any field'],
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
    createdAt: '2024-11-15',
  },
  {
    id: 'sch-5',
    universityId: 'uni-5',
    university: mockUniversities['uni-5'],
    title: 'Research Innovation Grant - PhD Program',
    description: 'PhD scholarship for groundbreaking research in emerging technologies. Designed for exceptional researchers who want to push the boundaries of human knowledge in cutting-edge fields like AI, quantum computing, biotechnology, and renewable energy.',
    amount: 60000,
    currency: 'USD',
    deadline: '2025-06-30',
    requirements: [
      'Master\'s degree completed with distinction',
      'Minimum GPA of 3.7 out of 4.0',
      'Research proposal (2000-3000 words) with clear methodology',
      'Three academic reference letters from research supervisors',
      'Publication record (at least 2 peer-reviewed papers preferred)',
      'Interview with faculty committee',
    ],
    benefits: [
      'Full PhD funding for 4 years',
      'Annual research budget of $10,000',
      'Conference travel support (up to 3 international conferences per year)',
      'Publication support and editing services',
      'Access to state-of-the-art laboratory facilities',
      'Teaching assistantship opportunities',
      'Industry collaboration projects',
      'Post-doctoral placement assistance',
    ],
    category: 'research',
    level: 'phd',
    coverageType: 'full',
    numberOfAwards: 5,
    eligibleCountries: ['All countries'],
    minGPA: 3.7,
    fieldOfStudy: ['Computer Science', 'Artificial Intelligence', 'Robotics', 'Biotechnology', 'Quantum Computing'],
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
    createdAt: '2024-11-20',
  },
  {
    id: 'sch-6',
    universityId: 'uni-6',
    university: mockUniversities['uni-6'],
    title: 'Creative Arts Excellence Scholarship',
    description: 'Supporting talented artists in visual arts, music, and performing arts. This scholarship recognizes artistic excellence and provides resources for creative development and artistic expression.',
    amount: 35000,
    currency: 'USD',
    deadline: '2025-04-30',
    requirements: [
      'Minimum GPA of 3.3 out of 4.0',
      'Portfolio of artwork or performance recordings',
      'Artist statement (500 words)',
      'Two recommendation letters from art instructors',
      'Audition or portfolio review (depending on discipline)',
    ],
    benefits: [
      'Partial tuition coverage (70%)',
      'Access to professional studios and equipment',
      'Exhibition and performance opportunities',
      'Mentorship from established artists',
      'Materials and supplies budget',
      'Residency program participation',
    ],
    category: 'arts',
    level: 'undergraduate',
    coverageType: 'partial',
    numberOfAwards: 20,
    eligibleCountries: ['All countries'],
    minGPA: 3.3,
    fieldOfStudy: ['Fine Arts', 'Music', 'Theater', 'Dance', 'Film'],
    imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800',
    createdAt: '2024-11-25',
  },
  {
    id: 'sch-7',
    universityId: 'uni-1',
    university: mockUniversities['uni-1'],
    title: 'Need-Based Financial Aid Scholarship',
    description: 'Supporting students with exceptional academic potential who demonstrate financial need. This scholarship ensures that financial barriers do not prevent talented students from accessing quality education.',
    amount: 45000,
    currency: 'USD',
    deadline: '2025-03-15',
    requirements: [
      'Minimum GPA of 3.4 out of 4.0',
      'Demonstration of financial need with documentation',
      'Personal essay about overcoming challenges',
      'Family income documentation',
      'Academic transcripts',
    ],
    benefits: [
      'Full or partial tuition based on need',
      'Living expense stipend',
      'Book allowance',
      'Work-study opportunities',
      'Career development support',
    ],
    category: 'need-based',
    level: 'undergraduate',
    coverageType: 'full',
    numberOfAwards: 40,
    eligibleCountries: ['Colombia', 'Peru', 'Bolivia', 'Ecuador'],
    minGPA: 3.4,
    fieldOfStudy: ['Any field'],
    imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800',
    createdAt: '2024-11-28',
  },
  {
    id: 'sch-8',
    universityId: 'uni-2',
    university: mockUniversities['uni-2'],
    title: 'Entrepreneurship & Innovation Award',
    description: 'For aspiring entrepreneurs with innovative business ideas. This scholarship supports students who want to create startups and drive innovation in various industries.',
    amount: 28000,
    currency: 'USD',
    deadline: '2025-05-10',
    requirements: [
      'Minimum GPA of 3.3 out of 4.0',
      'Business plan or startup pitch deck',
      'Evidence of entrepreneurial activities',
      'Video pitch (5 minutes)',
      'Letters of recommendation',
    ],
    benefits: [
      'Partial tuition coverage',
      'Startup incubator access',
      'Mentorship from successful entrepreneurs',
      'Seed funding opportunity ($5,000)',
      'Networking with investors',
      'Business development workshops',
    ],
    category: 'merit',
    level: 'graduate',
    coverageType: 'partial',
    numberOfAwards: 15,
    eligibleCountries: ['All countries'],
    minGPA: 3.3,
    fieldOfStudy: ['Business', 'Entrepreneurship', 'Innovation Management'],
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
    createdAt: '2024-12-01',
  },
];

// Store en memoria para simular persistencia
const currentScholarships: Scholarship[] = JSON.parse(JSON.stringify(mockScholarships));

export const scholarshipService = {
  /**
   * Obtener todas las becas
   */
  async getAllScholarships(): Promise<Scholarship[]> {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return JSON.parse(JSON.stringify(currentScholarships));
  },

  /**
   * Obtener beca por ID
   */
  async getScholarshipById(id: string): Promise<Scholarship | null> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const scholarship = currentScholarships.find(s => s.id === id);
    return scholarship ? JSON.parse(JSON.stringify(scholarship)) : null;
  },

  /**
   * Obtener becas filtradas
   */
  async getFilteredScholarships(filters: ScholarshipFilters): Promise<Scholarship[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filtered = [...currentScholarships];

    // Filtrar por categoría
    if (filters.category) {
      filtered = filtered.filter(s => s.category === filters.category);
    }

    // Filtrar por nivel académico
    if (filters.level) {
      filtered = filtered.filter(s => s.level === filters.level);
    }

    // Filtrar por tipo de cobertura
    if (filters.coverageType) {
      filtered = filtered.filter(s => s.coverageType === filters.coverageType);
    }

    // Filtrar por monto mínimo
    if (filters.minAmount !== undefined) {
      filtered = filtered.filter(s => s.amount >= filters.minAmount!);
    }

    // Filtrar por monto máximo
    if (filters.maxAmount !== undefined) {
      filtered = filtered.filter(s => s.amount <= filters.maxAmount!);
    }

    // Filtrar por país elegible
    if (filters.country) {
      filtered = filtered.filter(s => 
        s.eligibleCountries.includes('All countries') || 
        s.eligibleCountries.some(c => c.toLowerCase().includes(filters.country!.toLowerCase()))
      );
    }

    // Filtrar por búsqueda de texto
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(s =>
        s.title.toLowerCase().includes(searchLower) ||
        s.description.toLowerCase().includes(searchLower) ||
        s.university?.name.toLowerCase().includes(searchLower) ||
        s.fieldOfStudy?.some(field => field.toLowerCase().includes(searchLower))
      );
    }

    return JSON.parse(JSON.stringify(filtered));
  },

  /**
   * Obtener becas recomendadas para un estudiante
   * Basado en GPA, intereses, etc.
   */
  async getRecommendedScholarships(_studentId: string, studentGPA?: number): Promise<Scholarship[]> {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    // Filtrar becas donde el estudiante cumple los requisitos de GPA
    const recommended = currentScholarships.filter(s => {
      if (studentGPA && s.minGPA) {
        return studentGPA >= s.minGPA;
      }
      return true;
    });

    // Priorizar becas full coverage y con más beneficios
    recommended.sort((a, b) => {
      if (a.coverageType === 'full' && b.coverageType !== 'full') return -1;
      if (a.coverageType !== 'full' && b.coverageType === 'full') return 1;
      return b.amount - a.amount;
    });

    // Retornar top 3-6 recomendaciones
    return JSON.parse(JSON.stringify(recommended.slice(0, 6)));
  },

  /**
   * Obtener becas por universidad
   */
  async getScholarshipsByUniversity(universityId: string): Promise<Scholarship[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const scholarships = currentScholarships.filter(s => s.universityId === universityId);
    return JSON.parse(JSON.stringify(scholarships));
  },

  /**
   * Buscar becas por campo de estudio
   */
  async searchByFieldOfStudy(field: string): Promise<Scholarship[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const fieldLower = field.toLowerCase();
    const results = currentScholarships.filter(s => 
      s.fieldOfStudy?.some(f => f.toLowerCase().includes(fieldLower))
    );
    
    return JSON.parse(JSON.stringify(results));
  },

  /**
   * Obtener estadísticas de becas
   */
  async getScholarshipStats() {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      total: currentScholarships.length,
      byCategory: {
        merit: currentScholarships.filter(s => s.category === 'merit').length,
        'need-based': currentScholarships.filter(s => s.category === 'need-based').length,
        sports: currentScholarships.filter(s => s.category === 'sports').length,
        arts: currentScholarships.filter(s => s.category === 'arts').length,
        research: currentScholarships.filter(s => s.category === 'research').length,
      },
      byLevel: {
        undergraduate: currentScholarships.filter(s => s.level === 'undergraduate').length,
        graduate: currentScholarships.filter(s => s.level === 'graduate').length,
        phd: currentScholarships.filter(s => s.level === 'phd').length,
      },
      byCoverage: {
        full: currentScholarships.filter(s => s.coverageType === 'full').length,
        partial: currentScholarships.filter(s => s.coverageType === 'partial').length,
      },
      totalAmount: currentScholarships.reduce((sum, s) => sum + s.amount, 0),
      averageAmount: Math.round(currentScholarships.reduce((sum, s) => sum + s.amount, 0) / currentScholarships.length),
    };
  },
};
