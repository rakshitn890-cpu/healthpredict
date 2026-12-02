'use client';

import React, { useState } from 'react';
import Badge from '@/components/ui/Badge';
import { ChevronUp, ChevronDown, Eye, MoreHorizontal } from 'lucide-react';

type RiskTier = 'high' | 'medium' | 'low';
type StatusTier = 'reviewed' | 'pending' | 'processing';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bmi: number;
  glucose: number;
  hba1c: number;
  systolicBp: number;
  ldl: number;
  riskScore: number;
  riskTier: RiskTier;
  disease: string;
  status: StatusTier;
  assessedAt: string;
}

const mockPatients: Patient[] = [
  { id: 'PT-0041', name: 'Marcus Webb', age: 58, gender: 'M', bmi: 31.2, glucose: 148, hba1c: 7.1, systolicBp: 138, ldl: 142, riskScore: 82, riskTier: 'high', disease: 'Diabetes', status: 'reviewed', assessedAt: '2026-07-27' },
  { id: 'PT-0038', name: 'Priya Nair', age: 52, gender: 'F', bmi: 28.7, glucose: 134, hba1c: 6.8, systolicBp: 144, ldl: 168, riskScore: 76, riskTier: 'high', disease: 'CVD', status: 'pending', assessedAt: '2026-07-27' },
  { id: 'PT-0035', name: 'David Okafor', age: 61, gender: 'M', bmi: 33.1, glucose: 158, hba1c: 7.4, systolicBp: 152, ldl: 155, riskScore: 88, riskTier: 'high', disease: 'Both', status: 'reviewed', assessedAt: '2026-07-26' },
  { id: 'PT-0033', name: 'Linda Kowalski', age: 47, gender: 'F', bmi: 26.4, glucose: 118, hba1c: 6.1, systolicBp: 126, ldl: 128, riskScore: 54, riskTier: 'medium', disease: 'Diabetes', status: 'reviewed', assessedAt: '2026-07-26' },
  { id: 'PT-0031', name: 'Raj Patel', age: 44, gender: 'M', bmi: 29.3, glucose: 112, hba1c: 5.9, systolicBp: 131, ldl: 139, riskScore: 48, riskTier: 'medium', disease: 'CVD', status: 'processing', assessedAt: '2026-07-26' },
  { id: 'PT-0029', name: 'Carmen Ruiz', age: 55, gender: 'F', bmi: 30.8, glucose: 141, hba1c: 6.9, systolicBp: 140, ldl: 161, riskScore: 71, riskTier: 'high', disease: 'Both', status: 'pending', assessedAt: '2026-07-25' },
  { id: 'PT-0027', name: 'Thomas Nguyen', age: 39, gender: 'M', bmi: 23.6, glucose: 94, hba1c: 5.3, systolicBp: 118, ldl: 108, riskScore: 19, riskTier: 'low', disease: 'Diabetes', status: 'reviewed', assessedAt: '2026-07-25' },
  { id: 'PT-0024', name: 'Aisha Mensah', age: 63, gender: 'F', bmi: 34.2, glucose: 162, hba1c: 7.8, systolicBp: 158, ldl: 172, riskScore: 91, riskTier: 'high', disease: 'Both', status: 'reviewed', assessedAt: '2026-07-25' },
  { id: 'PT-0022', name: 'James Thornton', age: 42, gender: 'M', bmi: 25.1, glucose: 101, hba1c: 5.6, systolicBp: 122, ldl: 118, riskScore: 28, riskTier: 'low', disease: 'CVD', status: 'reviewed', assessedAt: '2026-07-24' },
  { id: 'PT-0019', name: 'Mei-Ling Zhou', age: 49, gender: 'F', bmi: 27.9, glucose: 124, hba1c: 6.4, systolicBp: 133, ldl: 144, riskScore: 57, riskTier: 'medium', disease: 'Diabetes', status: 'pending', assessedAt: '2026-07-24' },
  { id: 'PT-0017', name: 'Omar Hassan', age: 56, gender: 'M', bmi: 32.0, glucose: 137, hba1c: 6.7, systolicBp: 146, ldl: 158, riskScore: 68, riskTier: 'medium', disease: 'CVD', status: 'reviewed', assessedAt: '2026-07-23' },
  { id: 'PT-0014', name: 'Svetlana Ivanova', age: 36, gender: 'F', bmi: 22.3, glucose: 88, hba1c: 5.1, systolicBp: 112, ldl: 96, riskScore: 13, riskTier: 'low', disease: 'Diabetes', status: 'reviewed', assessedAt: '2026-07-23' },
];

type SortKey = keyof Patient;

export default function PatientTable() {
  const [sortKey, setSortKey] = useState<SortKey>('riskScore');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [filterDisease, setFilterDisease] = useState<string>('All');
  const [filterTier, setFilterTier] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 8;

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const filtered = mockPatients
    .filter((p) => filterDisease === 'All' || p.disease === filterDisease)
    .filter((p) => filterTier === 'All' || p.riskTier === filterTier.toLowerCase())
    .filter(
      (p) =>
        search === '' ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronUp size={12} className="text-border" />;
    return sortDir === 'asc' ? (
      <ChevronUp size={12} className="text-