import jmrDesktop from '@/assets/jmr-hero-desktop.webp';
import jmrMovil from '@/assets/jmr-hero-movil.webp';


export const HeaderImg = () => {
    return (
        <div className='w-screen h-dvh object-cover'>
            <picture className='w-full h-full block' id='inicio'>
                <source media='(max-width:767px)' srcSet={jmrMovil} />
                <img src={jmrDesktop} alt="Jose Manuel Rincon - Hero" className="w-full h-full object-cover object-center" loading='lazy' />
            </picture>
        </div>
    )
}
