import { services } from './utils/services';
import { people } from './utils/people';
import { ServicesSectionHome } from './Components/Service';
import { AboutTeamSectionHome } from './Components/About';
import { ContactCallout } from './Components/Contact';
import { Hero } from './Components/Hero';

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <AboutTeamSectionHome people={people} />
      <ServicesSectionHome services={services.slice(0, 5)} />
      <ContactCallout people={people}/>
    </div>
  )
}
