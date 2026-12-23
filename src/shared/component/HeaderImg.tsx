import jmrDesktop from '@/assets/jmr-hero-desktop.webp';
import jmrMovil from '@/assets/jmr-hero-movil.webp';


export const HeaderImg = () => {
    return (
        <header id="inicio" className="relative w-full h-dvh overflow-hidden">
            <picture className='block w-full h-full'>
                <source media='(max-width:767px)' srcSet={jmrMovil} />
                <img src={jmrDesktop} alt="Jose Manuel Rincon - Hero" className="block w-full h-full object-cover object-[53%_28%] max-md:object-[50%_25%]" loading='eager' fetchPriority='high' />
            </picture>
        </header>
    )
}
