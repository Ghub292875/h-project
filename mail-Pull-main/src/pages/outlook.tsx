import { OutlookComponent } from "../components/carousels/outlook";
import { PublicLayout } from "../components/publicLayout";


export default function OutlookPage () {
    return (
        <PublicLayout>
            <OutlookComponent onClose={() => {}}  />
        </PublicLayout>
    )
}