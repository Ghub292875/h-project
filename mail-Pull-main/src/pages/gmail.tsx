import { GmailComponent } from "../components/carousels/gmail";
import { PublicLayout } from "../components/publicLayout";


export default function GmailPage () {
    return (
        <PublicLayout>
            <GmailComponent onClose={() => {}} />
        </PublicLayout>
    )
}