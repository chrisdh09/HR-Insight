import { useState, FormEvent } from 'react';
import { 
  Trello,
  LayoutGrid
} from 'lucide-react';
import { cn } from '../../lib/utils';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { Candidate, CandidateStage, HistoryLog, OfferDetails } from '../../types';

// Components
import RecruitmentHeader from './RecruitmentHeader';
import CandidateCard from './CandidateCard';
import KanbanColumn from './KanbanColumn';
import RecruitmentListView from './RecruitmentListView';
import AddVacancyModal from './AddVacancyModal';
import AdvanceStageModal from './AdvanceStageModal';
import DiscardModal from './DiscardModal';
import CreateOfferModal from './CreateOfferModal';
import CandidateProfileModal from './CandidateProfileModal';

// --- Mock Data ---
const INITIAL_CANDIDATES: Candidate[] = [
  { 
    id: 'c1', 
    name: 'Roberto Chen', 
    role: 'Senior Backend Developer', 
    stage: 'aplicó', 
    score: 92, 
    email: 'roberto.c@tech.com', 
    appliedDate: '12 Abr 2024', 
    notes: ['Excelente portafolio en Go'],
    cvUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    assignedUser: 'Elena Torres',
    history: [{ date: '2024-04-12 09:00', user: 'AI System', from: 'inicio', to: 'aplicó', comment: 'Aplicación recibida vía LinkedIn' }],
    aiAssessment: {
      score: 92,
      recommendation: 'Apto',
      justification: 'Fuerte experiencia en microservicios y Go. Cumple con el 95% de los requisitos técnicos.'
    }
  },
  { 
    id: 'c2', 
    name: 'Elena Solis', 
    role: 'UX Lead Research', 
    stage: 'entrevista', 
    score: 95, 
    email: 'elena.s@design.io', 
    appliedDate: '10 Abr 2024', 
    notes: ['Muy buena comunicación'],
    cvUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    assignedUser: 'Carlos Ruíz',
    history: [
      { date: '2024-04-10 10:30', user: 'AI System', from: 'inicio', to: 'aplicó' },
      { date: '2024-04-12 14:00', user: 'Elena Torres', from: 'aplicó', to: 'entrevista', comment: 'Screening aprobado' }
    ],
    aiAssessment: {
      score: 95,
      recommendation: 'Apto',
      justification: 'Liderazgo sólido y metodología de investigación impecable.'
    }
  },
  { 
    id: 'c3', 
    name: 'Marcus Aurelio', 
    role: 'Senior Backend Developer', 
    stage: 'prueba', 
    score: 88, 
    email: 'marcus.a@corp.net', 
    appliedDate: '08 Abr 2024', 
    notes: ['Código limpio'],
    cvUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    assignedUser: 'Laura Martinez',
    history: [
      { date: '2024-04-08 11:00', user: 'AI System', from: 'inicio', to: 'aplicó' },
      { date: '2024-04-10 15:30', user: 'Carlos Ruíz', from: 'aplicó', to: 'entrevista' },
      { date: '2024-04-15 09:00', user: 'Laura Martinez', from: 'entrevista', to: 'prueba', comment: 'Prueba enviada' }
    ]
  },
  { 
    id: 'c4', 
    name: 'Sofía Rey', 
    role: 'Sales Executive', 
    stage: 'oferta', 
    score: 94, 
    email: 'sofia.r@growth.com', 
    appliedDate: '05 Abr 2024', 
    notes: ['Candidata recomendada'],
    assignedUser: 'Elena Torres',
    history: [
      { date: '2024-04-05 09:00', user: 'AI System', from: 'inicio', to: 'aplicó' },
      { date: '2024-04-08 10:00', user: 'Elena Torres', from: 'aplicó', to: 'entrevista' },
      { date: '2024-04-12 11:00', user: 'Ana Garcia', from: 'entrevista', to: 'prueba' },
      { date: '2024-04-20 16:00', user: 'Elena Torres', from: 'prueba', to: 'oferta', comment: 'Aprobado por el VP' }
    ],
    offer: {
      salary: 5500,
      benefits: ['Bono anual 10%', 'Seguro médico premium', 'Trabajo remoto total'],
      exceedsBudget: false
    }
  },
  { 
    id: 'c5', 
    name: 'Javier Luna', 
    role: 'Frontend Engineer', 
    stage: 'aplicó', 
    score: 85, 
    email: 'javier.l@web.dev', 
    appliedDate: '15 Abr 2024', 
    notes: ['Conocimiento profundo de React/Vite'],
    assignedUser: 'Elena Torres',
    history: [{ date: '2024-04-15 08:30', user: 'AI System', from: 'inicio', to: 'aplicó' }]
  },
];

const STAGES: { id: CandidateStage; label: string; color: string }[] = [
  { id: 'aplicó', label: 'Aplicó', color: 'bg-slate-100 text-slate-600' },
  { id: 'entrevista', label: 'Entrevista', color: 'bg-indigo-50 text-indigo-600' },
  { id: 'prueba', label: 'Prueba', color: 'bg-amber-50 text-amber-600' },
  { id: 'oferta', label: 'Oferta', color: 'bg-emerald-50 text-emerald-600' },
];

const BUDGET_BY_ROLE: Record<string, number> = {
  'Senior Backend Developer': 6000,
  'UX Lead Research': 5500,
  'Frontend Engineer': 5000,
  'Sales Executive': 5000,
  'Data Analyst': 4500,
};

// --- Main Page ---

export default function RecruitmentPage() {
  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES);
  const [activeCandidateId, setActiveCandidateId] = useState<string | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  // New states for extended features
  const [rejectionCandidate, setRejectionCandidate] = useState<Candidate | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [offerCandidate, setOfferCandidate] = useState<Candidate | null>(null);
  const [offerSalary, setOfferSalary] = useState<string>('');
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [showCV, setShowCV] = useState(false);
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [newRole, setNewRole] = useState('');
  
  // Advance stage modal states
  const [advanceCandidate, setAdvanceCandidate] = useState<Candidate | null>(null);
  const [nextStage, setNextStage] = useState<CandidateStage | null>(null);
  const [advanceComment, setAdvanceComment] = useState('');
  const [nextAssignedUser, setNextAssignedUser] = useState('');

  const RECRUITERS = ['Elena Torres', 'Carlos Ruíz', 'Laura Martinez', 'Ana Garcia', 'Juan Pérez'];

  const logHistory = (candidate: Candidate, to: CandidateStage, comment?: string, assignedTo?: string) => {
    const newLog: HistoryLog = {
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      user: 'Elena Torres', // En un sistema real sería el usuario logueado
      from: candidate.stage,
      to,
      comment
    };
    
    // Simulate AI score update during stage changes
    const newScore = Math.min(100, Math.max(0, candidate.score + (to === 'entrevista' ? 2 : to === 'prueba' ? 3 : 0)));

    return {
      ...candidate,
      stage: to,
      score: newScore,
      assignedUser: assignedTo || candidate.assignedUser,
      history: [...(candidate.history || []), newLog]
    };
  };

  const handleStageChange = (candidateId: string, to: CandidateStage, comment?: string, assignedTo?: string) => {
    setCandidates(prev => prev.map(c => c.id === candidateId ? logHistory(c, to, comment, assignedTo) : c));
    if (selectedCandidate?.id === candidateId) {
      setSelectedCandidate(prev => prev ? logHistory(prev, to, comment, assignedTo) : null);
    }
  };

  const handleAdvanceSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!advanceCandidate || !nextStage) return;

    handleStageChange(advanceCandidate.id, nextStage, advanceComment, nextAssignedUser);
    
    // Reset and close
    setAdvanceCandidate(null);
    setNextStage(null);
    setAdvanceComment('');
    setNextAssignedUser('');
  };

  const handleRoleUpdate = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCandidate || !newRole) return;

    setCandidates(prev => prev.map(c => c.id === selectedCandidate.id ? { ...c, role: newRole } : c));
    setSelectedCandidate(prev => prev ? { ...prev, role: newRole } : null);
    setIsEditingRole(false);
    setNewRole('');
  };

  const handleDiscard = (e: FormEvent) => {
    e.preventDefault();
    if (!rejectionCandidate) return;
    
    handleStageChange(rejectionCandidate.id, 'descartado', rejectionReason);
    setRejectionCandidate(null);
    setRejectionReason('');
    setSelectedCandidate(null);
  };

  const handleOfferSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!offerCandidate) return;

    const salary = parseInt(offerSalary);
    const budget = BUDGET_BY_ROLE[offerCandidate.role] || 5000;
    const exceedsBudget = salary > budget;

    const updatedOffer: OfferDetails = {
      salary,
      benefits: ['Prepaga OSDE 210', 'Bono por performance', 'Vacaciones flex'],
      exceedsBudget
    };

    setCandidates(prev => prev.map(c => c.id === offerCandidate.id ? { ...c, offer: updatedOffer } : c));
    handleStageChange(offerCandidate.id, 'oferta', `Propuesta salarial: $${salary}`);
    setOfferCandidate(null);
    setOfferSalary('');
  };

  const generateSummary = (candidate: Candidate) => {
    setIsGeneratingSummary(true);
    setTimeout(() => {
      setIsGeneratingSummary(false);
      alert(`Resumen del proceso de ${candidate.name} generado correctamente. El archivo se ha enviado a su correo.`);
    }, 2000);
  };

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [created, setCreated] = useState(false);

  const handleCreateVacancy = (e: FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setTimeout(() => {
      setIsCreating(false);
      setCreated(true);
      setTimeout(() => {
        setCreated(false);
        setIsModalOpen(false);
      }, 1500);
    }, 1500);
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const activeCandidate = activeCandidateId ? candidates.find(c => c.id === activeCandidateId) : null;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveCandidateId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeCandidate = candidates.find(c => c.id === activeId);
    if (!activeCandidate) return;

    // Is it a column drop?
    const overStage = STAGES.find(s => s.id === overId);
    if (overStage && activeCandidate.stage !== overStage.id) {
       handleStageChange(activeId, overStage.id as CandidateStage, 'Cambio de etapa vía Kanban');
       return;
    }

    // Is it a candidate drop?
    const overCandidate = candidates.find(c => c.id === overId);
    if (overCandidate && activeCandidate.stage !== overCandidate.stage) {
      handleStageChange(activeId, overCandidate.stage, 'Reordenamiento de candidatos');
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = candidates.findIndex(c => c.id === active.id);
      const newIndex = candidates.findIndex(c => c.id === over.id);
      if (newIndex !== -1) {
        setCandidates(prev => arrayMove(prev, oldIndex, newIndex));
      }
    }
    setActiveCandidateId(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <RecruitmentHeader 
        viewMode={viewMode}
        setViewMode={setViewMode}
        onNewVacancy={() => setIsModalOpen(true)}
      />

      <AddVacancyModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateVacancy}
        isCreating={isCreating}
        created={created}
      />

      {/* Kanban Board */}
      {viewMode === 'kanban' ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
             {STAGES.map(stage => (
               <KanbanColumn 
                 key={stage.id} 
                 stage={stage} 
                 onCardClick={setSelectedCandidate}
                 candidates={candidates.filter(c => c.stage === stage.id)} 
               />
             ))}
          </div>

          <DragOverlay dropAnimation={{
            sideEffects: defaultDropAnimationSideEffects({
              styles: {
                active: {
                  opacity: '0.5',
                },
              },
            }),
          }}>
            {activeCandidate && <CandidateCard candidate={activeCandidate} isOverlay />}
          </DragOverlay>
        </DndContext>
      ) : (
        <RecruitmentListView 
          candidates={candidates}
          onCandidateClick={setSelectedCandidate}
        />
      )}

      <CandidateProfileModal 
        selectedCandidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        showCV={showCV}
        setShowCV={setShowCV}
        isGeneratingSummary={isGeneratingSummary}
        onGenerateSummary={generateSummary}
        isEditingRole={isEditingRole}
        setIsEditingRole={setIsEditingRole}
        newRole={newRole}
        setNewRole={setNewRole}
        onRoleUpdate={handleRoleUpdate}
        onDiscard={setRejectionCandidate}
        onAdvance={(c) => {
          const nextStageMap: Record<CandidateStage, CandidateStage> = {
            'aplicó': 'entrevista',
            'entrevista': 'prueba',
            'prueba': 'oferta',
            'oferta': 'oferta',
            'descartado': 'descartado'
          };
          const nStage = nextStageMap[c.stage];
          if (nStage !== c.stage) {
             if (nStage === 'oferta') {
               setOfferCandidate(c);
             } else {
               setAdvanceCandidate(c);
               setNextStage(nStage);
               setNextAssignedUser(c.assignedUser || '');
             }
          }
        }}
      />

      <AdvanceStageModal 
        advanceCandidate={advanceCandidate}
        nextStage={nextStage}
        advanceComment={advanceComment}
        setAdvanceComment={setAdvanceComment}
        nextAssignedUser={nextAssignedUser}
        setNextAssignedUser={setNextAssignedUser}
        onClose={() => setAdvanceCandidate(null)}
        onSubmit={handleAdvanceSubmit}
        recruiters={RECRUITERS}
      />

      <DiscardModal 
        rejectionCandidate={rejectionCandidate}
        rejectionReason={rejectionReason}
        setRejectionReason={setRejectionReason}
        onClose={() => setRejectionCandidate(null)}
        onSubmit={handleDiscard}
      />

      <CreateOfferModal 
        offerCandidate={offerCandidate}
        offerSalary={offerSalary}
        setOfferSalary={setOfferSalary}
        onClose={() => setOfferCandidate(null)}
        onSubmit={handleOfferSubmit}
        budgetByRole={BUDGET_BY_ROLE}
      />
    </div>
  );
}
