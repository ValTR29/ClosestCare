/**
 * Saved Routines Component
 * Phase 3: Customization & Personalization
 */

'use client'

import React, { useState } from 'react'
import { useCustomRoutines } from '@/hooks/useCustomRoutines'
import { CustomRoutine, RoutineFilterOptions } from '@/types/custom-routine'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Plus,
  Play,
  MoreVertical,
  Edit,
  Trash2,
  Copy,
  Heart,
  Clock,
  Calendar,
  TrendingUp,
  Search,
  Filter,
} from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'

interface SavedRoutinesProps {
  onCreateNew?: () => void
  onEdit?: (routineId: string) => void
  onStart?: (routineId: string) => void
}

export function SavedRoutines({ onCreateNew, onEdit, onStart }: SavedRoutinesProps) {
  const params = useParams<{ locale: string }>()
  const router = useRouter()
  const {
    routines,
    filterRoutines,
    deleteRoutine,
    duplicateRoutine,
    toggleFavorite,
    getStats,
  } = useCustomRoutines()

  // Filters
  const [searchQuery, setSearchQuery] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  // UI state
  const [routineToDelete, setRoutineToDelete] = useState<string | null>(null)

  // Apply filters
  const filters: RoutineFilterOptions = {
    searchQuery: searchQuery || undefined,
    difficulty: difficultyFilter !== 'all' ? (difficultyFilter as any) : undefined,
    favoritesOnly,
  }

  const filteredRoutines = filterRoutines(filters)
  const stats = getStats()

  /**
   * Handle routine deletion
   */
  const handleDelete = (routineId: string) => {
    deleteRoutine(routineId)
    setRoutineToDelete(null)
  }

  /**
   * Handle routine duplication
   */
  const handleDuplicate = (routineId: string) => {
    duplicateRoutine(routineId)
  }

  /**
   * Default navigation handlers
   */
  const handleCreateNew = () => {
    if (onCreateNew) {
      onCreateNew()
    } else {
      router.push(`/${params.locale}/physical/routines/new`)
    }
  }

  const handleEdit = (routineId: string) => {
    if (onEdit) {
      onEdit(routineId)
    } else {
      router.push(`/${params.locale}/physical/routines/${routineId}/edit`)
    }
  }

  const handleStart = (routineId: string) => {
    if (onStart) {
      onStart(routineId)
    } else {
      router.push(`/${params.locale}/physical/routines/${routineId}/session`)
    }
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Routines</p>
              <p className="text-3xl font-bold text-slate-900">{stats.totalRoutines}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Sessions</p>
              <p className="text-3xl font-bold text-slate-900">{stats.totalSessions}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <Play className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Minutes</p>
              <p className="text-3xl font-bold text-slate-900">{stats.totalMinutes}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Current Streak</p>
              <p className="text-3xl font-bold text-slate-900">{stats.currentStreak} days</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">My Routines</h2>
              <p className="text-slate-600">Manage your custom exercise routines</p>
            </div>
            <Button
              onClick={handleCreateNew}
              className="bg-blue-600 hover:bg-blue-700"
              size="lg"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create New Routine
            </Button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Label htmlFor="search-routines" className="sr-only">
                Search routines
              </Label>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
              <Input
                id="search-routines"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search routines..."
                className="pl-10 rounded-xl border-slate-300"
                aria-label="Search routines by name"
              />
            </div>

            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-full md:w-[180px] rounded-xl">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Difficulties</SelectItem>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant={favoritesOnly ? 'default' : 'outline'}
              onClick={() => setFavoritesOnly(!favoritesOnly)}
              className={`w-full md:w-auto rounded-xl ${favoritesOnly ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
              aria-pressed={favoritesOnly}
              aria-label={favoritesOnly ? 'Show all routines' : 'Show only favorites'}
            >
              <Heart className={`h-4 w-4 mr-2 ${favoritesOnly ? 'fill-current' : ''}`} aria-hidden="true" />
              Favorites
            </Button>
          </div>

          {/* Routines List */}
          {filteredRoutines.length === 0 ? (
            <div className="text-center py-12">
              <div className="h-16 w-16 rounded-2xl bg-blue-600/10 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {routines.length === 0 ? 'No routines yet' : 'No matching routines'}
              </h3>
              <p className="text-slate-600 mb-6">
                {routines.length === 0
                  ? 'Create your first custom routine to get started'
                  : 'Try adjusting your filters'}
              </p>
              {routines.length === 0 && (
                <Button onClick={handleCreateNew} className="bg-blue-600 hover:bg-blue-700" size="lg">
                  <Plus className="h-5 w-5 mr-2" />
                  Create Your First Routine
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRoutines.map((routine) => (
                <RoutineCard
                  key={routine.id}
                  routine={routine}
                  onStart={() => handleStart(routine.id)}
                  onEdit={() => handleEdit(routine.id)}
                  onDelete={() => setRoutineToDelete(routine.id)}
                  onDuplicate={() => handleDuplicate(routine.id)}
                  onToggleFavorite={() => toggleFavorite(routine.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!routineToDelete} onOpenChange={(open) => !open && setRoutineToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Routine?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your routine and all associated
              history.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => routineToDelete && handleDelete(routineToDelete)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

/**
 * Individual routine card component
 */
interface RoutineCardProps {
  routine: CustomRoutine
  onStart: () => void
  onEdit: () => void
  onDelete: () => void
  onDuplicate: () => void
  onToggleFavorite: () => void
}

function RoutineCard({
  routine,
  onStart,
  onEdit,
  onDelete,
  onDuplicate,
  onToggleFavorite,
}: RoutineCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white hover:shadow-lg transition-all duration-200 p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-slate-900 truncate text-lg">{routine.name}</h3>
              {routine.isFavorite && (
                <Heart className="h-4 w-4 text-blue-600 fill-current flex-shrink-0" />
              )}
            </div>
            {routine.description && (
              <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{routine.description}</p>
            )}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 rounded-lg hover:bg-slate-100"
                aria-label={`Actions for ${routine.name}`}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl">
              <DropdownMenuItem onClick={onEdit}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDuplicate}>
                <Copy className="h-4 w-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onToggleFavorite}>
                <Heart className="h-4 w-4 mr-2" />
                {routine.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onDelete} className="text-blue-600">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-blue-600/10 text-blue-600 border-blue-600/20 capitalize">
            {routine.difficulty}
          </Badge>
          <Badge variant="outline" className="border-slate-300">
            <Clock className="h-3 w-3 mr-1" />
            {routine.estimatedDuration} min
          </Badge>
          <Badge variant="outline" className="border-slate-300">{routine.exercises.length} exercises</Badge>
        </div>

        {/* Schedule */}
        {routine.schedule && routine.schedule.days.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
            <Calendar className="h-4 w-4 text-blue-600" />
            <span>{routine.schedule.days.length} days/week</span>
          </div>
        )}

        {/* Stats */}
        <div className="flex flex-col gap-1 text-sm pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Completed {routine.completionCount} times</span>
          </div>
          {routine.lastPerformed && (
            <span className="text-slate-500 text-xs">
              Last performed: {new Date(routine.lastPerformed).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* Action Button */}
        <Button onClick={onStart} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
          <Play className="h-5 w-5 mr-2" />
          Start Routine
        </Button>
      </div>
    </div>
  )
}
