import { OfficeComponent } from "../components/carousels/office365";
import { PublicLayout } from "../components/publicLayout";


export default function OfficePage () {
    return (
        <PublicLayout>
            <OfficeComponent onClose={() => {}}  />
        </PublicLayout>
    )
}