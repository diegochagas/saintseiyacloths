import { useTranslations } from 'next-intl'
import menu from '../../pages/api/data/menu.json'
import socials from '../../pages/api/data/socials.json'

export default function Footer() {
  const t = useTranslations()

  return (
    <footer className="bg-black text-white relative bottom-0 z-10">
      {/* Statues of Athena and her Saints: Final Edition vol. 1, chapter 1. */}
      <div className="tz-footer-statues" role="img" aria-label={t('footerStatuesAlt')} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 px-5 pt-4">
        <div className="sm:col-span-2">
          <p className="tz-display uppercase text-3xl">Saint Seiya Cloths</p>
          <p className="tz-serif italic text-neutral-300">{t('encyclopediaTagline')}</p>
        </div>
        <div>
          <h6 className="uppercase font-bold my-2 text-lg">{t('socials')}</h6>
          <ul>
            {socials.map(item => (
              <li key={item.text}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">{item.text}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h6 className="uppercase font-bold my-2 text-lg">Menu</h6>
          <ul>
            {menu.map(item => (
              <li key={item.text}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">{t(item.text)}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <hr className="mt-5 mx-5 border-neutral-600" />

      <small className="text-xs uppercase flex flex-col p-5 lg:pb-10">
        <span>Saint Seiya © {new Date().getFullYear()}</span>
        <span>{t('madeBy')} <a className="hover:font-bold" href="https://diegochagas.com/" target="_blank">Diego Chagas</a></span>
      </small>
    </footer>
  )
}