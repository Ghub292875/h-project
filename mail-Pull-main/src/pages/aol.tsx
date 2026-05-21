import { AolComponent } from "../components/carousels/aol";
import { PublicLayout } from "../components/publicLayout";


export default function AolPage () {
    return (
        <PublicLayout>
            <AolComponent onClose={() => {}}  />
        </PublicLayout>
    )
}