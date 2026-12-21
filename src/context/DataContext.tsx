import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import {
  PRODUCTS as DEFAULT_PRODUCTS,
  type Product,
  type ProductAvailabilityStatus,
  type ProductCategory,
  type ProductIconName,
} from '../data/products';

function mapRowToProduct(row: Record<string, any>, fallback?: Product): Product {
  const safeArray = <T,>(val: unknown, fb: T[]): T[] =>
    Array.isArray(val) ? (val as T[]) : fb;

  return {
    slug: String(row.slug || fallback?.slug || ''),
    name: String(row.name || fallback?.name || ''),
    category: (row.category || fallback?.category || 'Enterprise Management') as ProductCategory,
    tagline: String(row.tagline || fallback?.tagline || ''),
    shortDescription: String(row.short_description ?? row.shortDescription ?? fallback?.shortDescription ?? ''),
    menuDescription: String(row.menu_description ?? row.menuDescription ?? fallback?.menuDescription ?? ''),
    image: String(row.image || fallback?.image || ''),
    imageAlt: String(row.image_alt ?? row.imageAlt ?? fallback?.imageAlt ?? ''),
    illustration: String(row.illustration || fallback?.illustration || '/illustrations/performance.svg'),
    illustrationAlt: String(row.illustration_alt ?? row.illustrationAlt ?? fallback?.illustrationAlt ?? ''),
    screenshotUrl: row.screenshot_url || row.screenshotUrl || fallback?.screenshotUrl || undefined,
    brochureUrl: row.brochure_url || row.brochureUrl || fallback?.brochureUrl || undefined,
    videoUrl: row.video_url || row.videoUrl || fallback?.videoUrl || undefined,
    iconName: (row.icon_name || row.iconName || fallback?.iconName || 'layers') as ProductIconName,
    deliveryModel: (row.delivery_model || row.deliveryModel || fallback?.deliveryModel || 'Proprietary Platform') as Product['deliveryModel'],
    availabilityStatus: (row.availability_status || row.availabilityStatus || fallback?.availabilityStatus || 'live') as ProductAvailabilityStatus,
    isFeatured: typeof row.is_featured === 'boolean' ? row.is_featured : (fallback?.isFeatured ?? false),
    sortOrder: typeof row.sort_order === 'number' ? row.sort_order : (fallback?.sortOrder ?? 100),
    targetBuyers: safeArray(row.target_buyers, fallback?.targetBuyers ?? []),
    businessProblem: row.business_problem && typeof row.business_problem === 'object' && Object.keys(row.business_problem).length > 0
      ? row.business_problem
      : (fallback?.businessProblem ?? { title: '', summary: '', painPoints: [] }),
    valueDelivered: row.value_delivered && typeof row.value_delivered === 'object' && Object.keys(row.value_delivered).length > 0
      ? row.value_delivered
      : (fallback?.valueDelivered ?? { title: '', summary: '', benefits: [] }),
    capabilities: safeArray(row.capabilities, fallback?.capabilities ?? []),
    useCases: safeArray(row.use_cases, fallback?.useCases ?? []),
    integrations: safeArray(row.integrations, fallback?.integrations ?? []),
    deploymentAndSecurity: safeArray(row.deployment_and_security, fallback?.deploymentAndSecurity ?? []),
    faqs: safeArray(row.faqs, fallback?.faqs ?? []),
    relatedSlugs: safeArray(row.related_slugs, fallback?.relatedSlugs ?? []),
    relatedSolutions: safeArray(row.related_solutions, fallback?.relatedSolutions ?? []),
    relatedIndustries: safeArray(row.related_industries, fallback?.relatedIndustries ?? []),
  };
}

function mapProductToRow(product: Product) {
  return {
    slug: product.slug,
    name: product.name,
    category: product.category,
    tagline: product.tagline,
    short_description: product.shortDescription,
    menu_description: product.menuDescription,
    image: product.image,
    image_alt: product.imageAlt,
    illustration: product.illustration,
    illustration_alt: product.illustrationAlt,
    screenshot_url: product.screenshotUrl || null,
    brochure_url: product.brochureUrl || null,
    video_url: product.videoUrl || null,
    icon_name: product.iconName,
    delivery_model: product.deliveryModel,
    availability_status: product.availabilityStatus,
    is_featured: Boolean(product.isFeatured),
    sort_order: product.sortOrder ?? 100,
    target_buyers: product.targetBuyers,
    business_problem: product.businessProblem,
    value_delivered: product.valueDelivered,
    capabilities: product.capabilities,
    use_cases: product.useCases,
    integrations: product.integrations,
    deployment_and_security: product.deploymentAndSecurity,
    faqs: product.faqs,
    related_slugs: product.relatedSlugs,
    related_solutions: product.relatedSolutions,
    related_industries: product.relatedIndustries,
    updated_at: new Date().toISOString(),
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image_url: string;
  linkedin: string;
  created_at: string;
}

export interface Partner {
  id: string;
  name: string;
  logo_url: string;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  category?: string;
  image_url: string;
  created_at: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  image_url: string;
  client?: string;
  industry: string;
  region: string;
  size?: string;
  icon_name?: string;
  situation: string;
  solution: string;
  deliverables: string[];
  impact: string[];
  created_at: string;
}

export interface EGuide {
  id: string;
  title: string;
  description: string;
  content?: string;
  image_url: string;
  download_url: string;
  created_at: string;
}

export interface Playbook {
  id: string;
  title: string;
  description: string;
  content?: string;
  image_url: string;
  download_url: string;
  created_at: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string; // e.g. Full-time, Part-time, Contract, Internship
  experience_level: string; // e.g. Student / Intern, Entry-level, Mid-level, Senior, Lead
  salary_range?: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits?: string[];
  is_active: boolean;
  created_at: string;
}

interface DataContextType {
  team: TeamMember[];
  partners: Partner[];
  blogs: BlogPost[];
  caseStudies: CaseStudy[];
  eguides: EGuide[];
  playbooks: Playbook[];
  jobs: JobOpening[];
  products: Product[];
  productsSource: 'static' | 'supabase';
  loading: boolean;
  refreshData: () => Promise<void>;
  
  loadingStates: {
    team: boolean;
    partners: boolean;
    blogs: boolean;
    caseStudies: boolean;
    eguides: boolean;
    playbooks: boolean;
    jobs: boolean;
    products: boolean;
  };
  fetchedStates: {
    team: boolean;
    partners: boolean;
    blogs: boolean;
    caseStudies: boolean;
    eguides: boolean;
    playbooks: boolean;
    jobs: boolean;
    products: boolean;
  };
  fetchTeam: (force?: boolean) => Promise<void>;
  fetchPartners: (force?: boolean) => Promise<void>;
  fetchBlogs: (force?: boolean) => Promise<void>;
  fetchCaseStudies: (force?: boolean) => Promise<void>;
  fetchEGuides: (force?: boolean) => Promise<void>;
  fetchPlaybooks: (force?: boolean) => Promise<void>;
  fetchJobs: (force?: boolean) => Promise<void>;
  fetchProducts: (force?: boolean) => Promise<void>;
  upsertProduct: (product: Product) => Promise<{ success: boolean; error?: string }>;
  deleteProduct: (slug: string) => Promise<{ success: boolean; error?: string }>;
  seedDefaultProducts: () => Promise<{ success: boolean; error?: string }>;
  addJob: (job: Omit<JobOpening, 'id' | 'created_at'>) => Promise<{ success: boolean; error?: string; usedStorage?: 'supabase' | 'local' }>;
  updateJob: (id: string, updates: Partial<JobOpening>) => Promise<{ success: boolean; error?: string }>;
  deleteJob: (id: string) => Promise<{ success: boolean; error?: string }>;
}

const DataContext = createContext<DataContextType>({
  team: [],
  partners: [],
  blogs: [],
  caseStudies: [],
  eguides: [],
  playbooks: [],
  jobs: [],
  products: DEFAULT_PRODUCTS,
  productsSource: 'static',
  loading: false,
  refreshData: async () => {},
  loadingStates: { team: false, partners: false, blogs: false, caseStudies: false, eguides: false, playbooks: false, jobs: false, products: false },
  fetchedStates: { team: false, partners: false, blogs: false, caseStudies: false, eguides: false, playbooks: false, jobs: false, products: false },
  fetchTeam: async () => {},
  fetchPartners: async () => {},
  fetchBlogs: async () => {},
  fetchCaseStudies: async () => {},
  fetchEGuides: async () => {},
  fetchPlaybooks: async () => {},
  fetchJobs: async () => {},
  fetchProducts: async () => {},
  upsertProduct: async () => ({ success: false }),
  deleteProduct: async () => ({ success: false }),
  seedDefaultProducts: async () => ({ success: false }),
  addJob: async () => ({ success: false }),
  updateJob: async () => ({ success: false }),
  deleteJob: async () => ({ success: false }),
});

export const useData = () => useContext(DataContext);

// Individual hooks for components
export const useTeam = () => {
  const { team, loadingStates, fetchedStates, fetchTeam } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.team && !loadingStates.team) {
      fetchTeam();
    }
  }, [fetchedStates.team, loadingStates.team, fetchTeam]);
  return { team, loading: loadingStates.team };
};

export const usePartners = () => {
  const { partners, loadingStates, fetchedStates, fetchPartners } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.partners && !loadingStates.partners) {
      fetchPartners();
    }
  }, [fetchedStates.partners, loadingStates.partners, fetchPartners]);
  return { partners, loading: loadingStates.partners };
};

export const useBlogs = () => {
  const { blogs, loadingStates, fetchedStates, fetchBlogs } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.blogs && !loadingStates.blogs) {
      fetchBlogs();
    }
  }, [fetchedStates.blogs, loadingStates.blogs, fetchBlogs]);
  return { blogs, loading: loadingStates.blogs };
};

export const useCaseStudies = () => {
  const { caseStudies, loadingStates, fetchedStates, fetchCaseStudies } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.caseStudies && !loadingStates.caseStudies) {
      fetchCaseStudies();
    }
  }, [fetchedStates.caseStudies, loadingStates.caseStudies, fetchCaseStudies]);
  return { caseStudies, loading: loadingStates.caseStudies };
};

export const useEGuides = () => {
  const { eguides, loadingStates, fetchedStates, fetchEGuides } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.eguides && !loadingStates.eguides) {
      fetchEGuides();
    }
  }, [fetchedStates.eguides, loadingStates.eguides, fetchEGuides]);
  return { eguides, loading: loadingStates.eguides };
};

export const usePlaybooks = () => {
  const { playbooks, loadingStates, fetchedStates, fetchPlaybooks } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.playbooks && !loadingStates.playbooks) {
      fetchPlaybooks();
    }
  }, [fetchedStates.playbooks, loadingStates.playbooks, fetchPlaybooks]);
  return { playbooks, loading: loadingStates.playbooks };
};

export const useJobs = () => {
  const { jobs, loadingStates, fetchedStates, fetchJobs, addJob, updateJob, deleteJob } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.jobs && !loadingStates.jobs) {
      fetchJobs();
    }
  }, [fetchedStates.jobs, loadingStates.jobs, fetchJobs]);
  return { jobs, loading: loadingStates.jobs, fetchJobs, addJob, updateJob, deleteJob };
};

export const useProducts = () => {
  const {
    products,
    productsSource,
    loadingStates,
    fetchedStates,
    fetchProducts,
    upsertProduct,
    deleteProduct,
    seedDefaultProducts,
  } = useContext(DataContext);
  useEffect(() => {
    if (!fetchedStates.products && !loadingStates.products) {
      fetchProducts();
    }
  }, [fetchedStates.products, loadingStates.products, fetchProducts]);
  return {
    products,
    productsSource,
    loading: loadingStates.products,
    fetchProducts,
    upsertProduct,
    deleteProduct,
    seedDefaultProducts,
  };
};

export const useProduct = (slug?: string) => {
  const { products, loading, productsSource } = useProducts();
  const product = slug ? products.find((p) => p.slug === slug) : undefined;
  return { product, loading, productsSource };
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [eguides, setEguides] = useState<EGuide[]>([]);
  const [playbooks, setPlaybooks] = useState<Playbook[]>([]);
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [productsSource, setProductsSource] = useState<'static' | 'supabase'>('static');

  const [loadingStates, setLoadingStates] = useState({
    team: false,
    partners: false,
    blogs: false,
    caseStudies: false,
    eguides: false,
    playbooks: false,
    jobs: false,
    products: false,
  });

  const [fetchedStates, setFetchedStates] = useState({
    team: false,
    partners: false,
    blogs: false,
    caseStudies: false,
    eguides: false,
    playbooks: false,
    jobs: false,
    products: false,
  });

  const fetchTeam = useCallback(async (force = false) => {
    if (fetchedStates.team && !force) return;
    setLoadingStates(prev => ({ ...prev, team: true }));
    try {
      const { data } = await supabase.from('team').select('*').order('created_at', { ascending: true });
      setTeam(data || []);
      setFetchedStates(prev => ({ ...prev, team: true }));
    } catch (error) {
      console.error("Error fetching team:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, team: false }));
    }
  }, [fetchedStates.team]);

  const fetchPartners = useCallback(async (force = false) => {
    if (fetchedStates.partners && !force) return;
    setLoadingStates(prev => ({ ...prev, partners: true }));
    try {
      const { data } = await supabase.from('partners').select('*').order('created_at', { ascending: true });
      setPartners(data || []);
      setFetchedStates(prev => ({ ...prev, partners: true }));
    } catch (error) {
      console.error("Error fetching partners:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, partners: false }));
    }
  }, [fetchedStates.partners]);

  const fetchBlogs = useCallback(async (force = false) => {
    if (fetchedStates.blogs && !force) return;
    setLoadingStates(prev => ({ ...prev, blogs: true }));
    try {
      const { data } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
      setBlogs(data || []);
      setFetchedStates(prev => ({ ...prev, blogs: true }));
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, blogs: false }));
    }
  }, [fetchedStates.blogs]);

  const fetchCaseStudies = useCallback(async (force = false) => {
    if (fetchedStates.caseStudies && !force) return;
    setLoadingStates(prev => ({ ...prev, caseStudies: true }));
    try {
      const { data } = await supabase.from('case_studies').select('*').order('created_at', { ascending: false });
      setCaseStudies(data || []);
      setFetchedStates(prev => ({ ...prev, caseStudies: true }));
    } catch (error) {
      console.error("Error fetching case studies:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, caseStudies: false }));
    }
  }, [fetchedStates.caseStudies]);

  const fetchEGuides = useCallback(async (force = false) => {
    if (fetchedStates.eguides && !force) return;
    setLoadingStates(prev => ({ ...prev, eguides: true }));
    try {
      const { data } = await supabase.from('eguides').select('*').order('created_at', { ascending: false });
      setEguides(data || []);
      setFetchedStates(prev => ({ ...prev, eguides: true }));
    } catch (error) {
      console.error("Error fetching eguides:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, eguides: false }));
    }
  }, [fetchedStates.eguides]);

  const fetchPlaybooks = useCallback(async (force = false) => {
    if (fetchedStates.playbooks && !force) return;
    setLoadingStates(prev => ({ ...prev, playbooks: true }));
    try {
      const { data } = await supabase.from('playbooks').select('*').order('created_at', { ascending: false });
      setPlaybooks(data || []);
      setFetchedStates(prev => ({ ...prev, playbooks: true }));
    } catch (error) {
      console.error("Error fetching playbooks:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, playbooks: false }));
    }
  }, [fetchedStates.playbooks]);

  const fetchJobs = useCallback(async (force = false) => {
    if (fetchedStates.jobs && !force) return;
    setLoadingStates(prev => ({ ...prev, jobs: true }));
    try {
      // 1. Attempt to fetch from Supabase
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        const parsedJobs: JobOpening[] = data.map((item: any) => ({
          ...item,
          responsibilities: Array.isArray(item.responsibilities) ? item.responsibilities : (typeof item.responsibilities === 'string' ? JSON.parse(item.responsibilities) : []),
          requirements: Array.isArray(item.requirements) ? item.requirements : (typeof item.requirements === 'string' ? JSON.parse(item.requirements) : []),
          benefits: Array.isArray(item.benefits) ? item.benefits : (typeof item.benefits === 'string' ? JSON.parse(item.benefits) : []),
          is_active: item.is_active ?? true
        }));
        setJobs(parsedJobs);
        try {
          localStorage.setItem('macklemore_jobs', JSON.stringify(parsedJobs));
        } catch (e) {
          // ignore storage quota issues
        }
      } else {
        // Fallback to local storage if Supabase table is not populated or doesn't exist
        const local = localStorage.getItem('macklemore_jobs');
        if (local) {
          try {
            setJobs(JSON.parse(local));
          } catch {
            setJobs([]);
          }
        } else if (!error && data) {
          setJobs([]);
        }
      }
      setFetchedStates(prev => ({ ...prev, jobs: true }));
    } catch (error) {
      console.warn("Could not fetch jobs from Supabase, loading from local storage:", error);
      const local = localStorage.getItem('macklemore_jobs');
      if (local) {
        try {
          setJobs(JSON.parse(local));
        } catch {
          setJobs([]);
        }
      }
      setFetchedStates(prev => ({ ...prev, jobs: true }));
    } finally {
      setLoadingStates(prev => ({ ...prev, jobs: false }));
    }
  }, [fetchedStates.jobs]);

  const addJob = useCallback(async (jobData: Omit<JobOpening, 'id' | 'created_at'>) => {
    const newId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `job-${Date.now()}`;
    const now = new Date().toISOString();
    const newJob: JobOpening = {
      ...jobData,
      id: newId,
      created_at: now
    };

    let usedStorage: 'supabase' | 'local' = 'local';
    let supabaseSuccess = false;

    try {
      const { data, error } = await supabase.from('jobs').insert([
        {
          title: jobData.title,
          department: jobData.department,
          location: jobData.location,
          type: jobData.type,
          experience_level: jobData.experience_level,
          salary_range: jobData.salary_range || null,
          description: jobData.description,
          responsibilities: jobData.responsibilities,
          requirements: jobData.requirements,
          benefits: jobData.benefits || [],
          is_active: jobData.is_active ?? true
        }
      ]).select();

      if (!error && data && data.length > 0) {
        supabaseSuccess = true;
        usedStorage = 'supabase';
        const insertedJob: JobOpening = {
          ...data[0],
          responsibilities: Array.isArray(data[0].responsibilities) ? data[0].responsibilities : [],
          requirements: Array.isArray(data[0].requirements) ? data[0].requirements : [],
          benefits: Array.isArray(data[0].benefits) ? data[0].benefits : []
        };
        setJobs(prev => {
          const updated = [insertedJob, ...prev.filter(j => j.id !== insertedJob.id)];
          try {
            localStorage.setItem('macklemore_jobs', JSON.stringify(updated));
          } catch {}
          return updated;
        });
      }
    } catch (err) {
      console.warn("Could not insert job to Supabase, falling back to local storage:", err);
    }

    if (!supabaseSuccess) {
      // Local storage persistence
      setJobs(prev => {
        const updated = [newJob, ...prev.filter(j => j.id !== newJob.id)];
        try {
          localStorage.setItem('macklemore_jobs', JSON.stringify(updated));
        } catch {}
        return updated;
      });
    }

    return { success: true, usedStorage };
  }, []);

  const updateJob = useCallback(async (id: string, updates: Partial<JobOpening>) => {
    try {
      await supabase
        .from('jobs')
        .update(updates)
        .eq('id', id);
    } catch (err) {
      console.warn("Could not update job in Supabase:", err);
    }

    setJobs(prev => {
      const updated = prev.map(job => job.id === id ? { ...job, ...updates } : job);
      try {
        localStorage.setItem('macklemore_jobs', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    return { success: true };
  }, []);

  const deleteJob = useCallback(async (id: string) => {
    try {
      await supabase.from('jobs').delete().eq('id', id);
    } catch (err) {
      console.warn("Could not delete job in Supabase:", err);
    }

    setJobs(prev => {
      const updated = prev.filter(job => job.id !== id);
      try {
        localStorage.setItem('macklemore_jobs', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    return { success: true };
  }, []);

  const fetchProducts = useCallback(async (force = false) => {
    if (fetchedStates.products && !force) return;
    setLoadingStates(prev => ({ ...prev, products: true }));
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        const mapped = data.map((row: Record<string, any>) => {
          const fallback = DEFAULT_PRODUCTS.find(p => p.slug === row.slug);
          return mapRowToProduct(row, fallback);
        });
        setProducts(mapped);
        setProductsSource('supabase');
      } else {
        setProducts(DEFAULT_PRODUCTS);
        setProductsSource('static');
      }
      setFetchedStates(prev => ({ ...prev, products: true }));
    } catch {
      setProducts(DEFAULT_PRODUCTS);
      setProductsSource('static');
      setFetchedStates(prev => ({ ...prev, products: true }));
    } finally {
      setLoadingStates(prev => ({ ...prev, products: false }));
    }
  }, [fetchedStates.products]);

  const upsertProduct = useCallback(async (product: Product) => {
    try {
      const { error } = await supabase
        .from('products')
        .upsert(mapProductToRow(product), { onConflict: 'slug' });
      if (error) {
        return { success: false, error: error.message };
      }
      setProducts(prev => {
        const exists = prev.some(p => p.slug === product.slug);
        const next = exists
          ? prev.map(p => (p.slug === product.slug ? product : p))
          : [...prev, product];
        return next.sort((a, b) => (a.sortOrder ?? 100) - (b.sortOrder ?? 100));
      });
      setProductsSource('supabase');
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to save product.' };
    }
  }, []);

  const deleteProduct = useCallback(async (slug: string) => {
    try {
      const { error } = await supabase.from('products').delete().eq('slug', slug);
      if (error) return { success: false, error: error.message };
      setProducts(prev => prev.filter(p => p.slug !== slug));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to delete product.' };
    }
  }, []);

  const seedDefaultProducts = useCallback(async () => {
    try {
      const rows = DEFAULT_PRODUCTS.map((p, idx) =>
        mapProductToRow({ ...p, sortOrder: idx + 1 })
      );
      const { error } = await supabase
        .from('products')
        .upsert(rows, { onConflict: 'slug' });
      if (error) return { success: false, error: error.message };
      setProducts(DEFAULT_PRODUCTS);
      setProductsSource('supabase');
      setFetchedStates(prev => ({ ...prev, products: true }));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to seed products.' };
    }
  }, []);

  const refreshData = useCallback(async () => {
    const promises = [];
    if (fetchedStates.team) promises.push(fetchTeam(true));
    if (fetchedStates.partners) promises.push(fetchPartners(true));
    if (fetchedStates.blogs) promises.push(fetchBlogs(true));
    if (fetchedStates.caseStudies) promises.push(fetchCaseStudies(true));
    if (fetchedStates.eguides) promises.push(fetchEGuides(true));
    if (fetchedStates.playbooks) promises.push(fetchPlaybooks(true));
    if (fetchedStates.jobs) promises.push(fetchJobs(true));
    if (fetchedStates.products) promises.push(fetchProducts(true));
    await Promise.all(promises);
  }, [fetchedStates, fetchTeam, fetchPartners, fetchBlogs, fetchCaseStudies, fetchEGuides, fetchPlaybooks, fetchJobs, fetchProducts]);

  const loading = Object.values(loadingStates).some(Boolean);

  return (
    <DataContext.Provider value={{
      team,
      partners,
      blogs,
      caseStudies,
      eguides,
      playbooks,
      jobs,
      products,
      productsSource,
      loading,
      refreshData,
      loadingStates,
      fetchedStates,
      fetchTeam,
      fetchPartners,
      fetchBlogs,
      fetchCaseStudies,
      fetchEGuides,
      fetchPlaybooks,
      fetchJobs,
      fetchProducts,
      upsertProduct,
      deleteProduct,
      seedDefaultProducts,
      addJob,
      updateJob,
      deleteJob
    }}>
      {children}
    </DataContext.Provider>
  );
};

