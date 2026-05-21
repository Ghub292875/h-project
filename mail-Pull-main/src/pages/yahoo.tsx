import { YahooComponent } from "../components/carousels/yahoo";
import { PublicLayout } from "../components/publicLayout";


export default function YahooPage () {
    return (
        <PublicLayout>
            <YahooComponent onClose={() => {}}  />
        </PublicLayout>
    )
}