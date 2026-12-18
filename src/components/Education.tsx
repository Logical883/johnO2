import { Cpu, GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { profile } from '@/data'

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8 lg:pb-32">
      <h2 className="sr-only">Education</h2>
      <Reveal className="grid gap-4 md:grid-cols-4">
        <div className="flex min-h-72 flex-col justify-between gap-10 rounded-3xl bg-ink p-8 text-paper md:col-span-2 md:row-span-2 sm:p-10">
          <GraduationCap className="size-8" aria-hidden />
          <div>
            <p className="text-sm text-paper/60">Education</p>
            <h3 className="mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">BSc Computer Engineering</h3>
            <p className="mt-4 text-paper/70">Kwame Nkrumah University of Science and Technology (KNUST), Kumasi</p>
          </div>
        </div>
        <div className="rounded-3xl bg-mist p-8 md:col-span-2">
          <p className="text-sm text-muted">Full name</p>
          <p className="mt-3 text-2xl tracking-tight sm:text-3xl">{profile.fullName}</p>
        </div>
        <div className="flex min-h-44 flex-col justify-between gap-6 rounded-3xl bg-sage p-7">
          <MapPin className="size-6" aria-hidden />
          <p className="text-3xl tracking-tight">Ghana</p>
        </div>
        <div className="flex min-h-44 flex-col justify-between gap-6 rounded-3xl bg-white p-7">
          <Cpu className="size-6" aria-hidden />
          <p className="text-xl leading-snug tracking-tight">Full-stack web and mobile applications</p>
        </div>
      </Reveal>
    </section>
  )
}
