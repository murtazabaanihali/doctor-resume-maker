"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { DoctorProfile } from "@/types/doctor"
import { ProfileStorage, type SavedProfile } from "@/lib/profile-storage"

interface ProfileContextType {
  currentProfile: DoctorProfile
  savedProfiles: SavedProfile[]
  currentProfileId: string | null
  isLoading: boolean

  // Profile management
  updateProfile: (profile: Partial<DoctorProfile>) => void
  saveProfile: (name?: string) => Promise<string>
  loadProfile: (id: string) => Promise<boolean>
  deleteProfile: (id: string) => Promise<boolean>
  createNewProfile: () => void

  // Auto-save
  enableAutoSave: boolean
  setEnableAutoSave: (enabled: boolean) => void

  // Import/Export
  exportProfile: (id: string) => string | null
  importProfile: (jsonData: string) => Promise<boolean>

  // Utility
  refreshProfiles: () => void
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export function useProfile() {
  const context = useContext(ProfileContext)
  if (context === undefined) {
    throw new Error("useProfile must be used within a ProfileProvider")
  }
  return context
}

interface ProfileProviderProps {
  children: ReactNode
}

export function ProfileProvider({ children }: ProfileProviderProps) {
  const [currentProfile, setCurrentProfile] = useState<DoctorProfile>(ProfileStorage.createEmptyProfile())
  const [savedProfiles, setSavedProfiles] = useState<SavedProfile[]>([])
  const [currentProfileId, setCurrentProfileId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [enableAutoSave, setEnableAutoSave] = useState(true)

  // Load initial data
  useEffect(() => {
    const loadInitialData = () => {
      const profiles = ProfileStorage.getAllProfiles()
      setSavedProfiles(profiles)

      const currentId = ProfileStorage.getCurrentProfileId()
      if (currentId) {
        const profile = ProfileStorage.loadProfile(currentId)
        if (profile) {
          setCurrentProfile(profile)
          setCurrentProfileId(currentId)
        }
      }

      setIsLoading(false)
    }

    loadInitialData()
  }, [])

  // Auto-save functionality
  useEffect(() => {
    if (!enableAutoSave || isLoading) return

    const autoSaveTimer = setTimeout(() => {
      if (currentProfile.firstName || currentProfile.lastName || currentProfile.email) {
        saveProfile()
      }
    }, 2000) // Auto-save after 2 seconds of inactivity

    return () => clearTimeout(autoSaveTimer)
  }, [currentProfile, enableAutoSave, isLoading])

  const updateProfile = (updates: Partial<DoctorProfile>) => {
    setCurrentProfile((prev) => ({ ...prev, ...updates }))
  }

  const saveProfile = async (name?: string): Promise<string> => {
    try {
      const profileId = ProfileStorage.saveProfile(currentProfile, name)
      setCurrentProfileId(profileId)
      refreshProfiles()
      return profileId
    } catch (error) {
      console.error("Error saving profile:", error)
      throw error
    }
  }

  const loadProfile = async (id: string): Promise<boolean> => {
    try {
      const profile = ProfileStorage.loadProfile(id)
      if (profile) {
        setCurrentProfile(profile)
        setCurrentProfileId(id)
        return true
      }
      return false
    } catch (error) {
      console.error("Error loading profile:", error)
      return false
    }
  }

  const deleteProfile = async (id: string): Promise<boolean> => {
    try {
      const success = ProfileStorage.deleteProfile(id)
      if (success) {
        refreshProfiles()

        // If deleted profile was current, create new empty profile
        if (currentProfileId === id) {
          createNewProfile()
        }
      }
      return success
    } catch (error) {
      console.error("Error deleting profile:", error)
      return false
    }
  }

  const createNewProfile = () => {
    setCurrentProfile(ProfileStorage.createEmptyProfile())
    setCurrentProfileId(null)
    ProfileStorage.clearCurrentProfileId()
  }

  const exportProfile = (id: string): string | null => {
    return ProfileStorage.exportProfile(id)
  }

  const importProfile = async (jsonData: string): Promise<boolean> => {
    try {
      const success = ProfileStorage.importProfile(jsonData)
      if (success) {
        refreshProfiles()
      }
      return success
    } catch (error) {
      console.error("Error importing profile:", error)
      return false
    }
  }

  const refreshProfiles = () => {
    setSavedProfiles(ProfileStorage.getAllProfiles())
  }

  const value: ProfileContextType = {
    currentProfile,
    savedProfiles,
    currentProfileId,
    isLoading,
    updateProfile,
    saveProfile,
    loadProfile,
    deleteProfile,
    createNewProfile,
    enableAutoSave,
    setEnableAutoSave,
    exportProfile,
    importProfile,
    refreshProfiles,
  }

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}
