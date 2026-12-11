import type { Skill } from '../../data/skills.ts'
import { cn } from '../../lib/cn.ts'

function SkillChip({ name, logo, invertInDark }: Skill) {
  return (
    <li className="flex cursor-pointer items-center gap-2 rounded-full bg-surface-2 px-3.5 py-2 text-sm font-medium transition hover:scale-105">
      <img
        src={logo}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        className={cn('size-5 object-contain', invertInDark && 'dark:invert')}
      />
      {name}
    </li>
  )
}

export default SkillChip
