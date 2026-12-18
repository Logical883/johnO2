import { Cpu, GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { profile } from '@/data'

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8 lg:pb-32">
      <h2 className="sr-only">Education</h2>
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex min-h-72 flex-col justify-between gap-10 rounded-3xl bg-ink p-8 text-paper sm:col-span-2 sm:p-10 lg:row-span-2">
          <GraduationCap className="size-8" aria-hidden />
          <div>
            <p className="text-sm text-paper/60">Education</p>
            <h3 className="mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">BSc Computer Engineering</h3>
            <p className="mt-4 text-paper/70">Kwame Nkrumah University of Science and Technology (KNUST), Kumasi</p>
          </div>
        </div>
        <figure className="relative min-h-[26rem] overflow-hidden rounded-3xl bg-white sm:row-span-2">
          <img
            src="images/john.webp"
            alt="Black and white portrait of John Appiah"
            width={1169}
            height={1280}
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-top grayscale"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-6 pt-16 text-xl leading-snug tracking-tight text-white">
            {profile.fullName}
          </figcaption>
        </figure>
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
