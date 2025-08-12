import { DoctorProfileForm } from "@/components/doctor-profile-form"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Medical Professional Resume Builder</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create a professional, ATS-friendly resume tailored specifically for healthcare professionals
          </p>
          <p className="mt-3 font-semibold">Made with ❤️ by <a href="https://murtazabaanihali.vercel.app" target="_blank">Murtaza Baanihali</a></p>
        </div>
        <DoctorProfileForm />
      </div>
    </div>
  )
}
