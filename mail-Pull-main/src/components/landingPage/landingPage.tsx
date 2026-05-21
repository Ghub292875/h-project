import { Div } from "../divComponent/div";
import "./landingPage.css"
import { useState } from "react";
import { GmailComponent } from "../carousels/gmail";
import { OutlookComponent } from "../carousels/outlook";
import { AolComponent } from "../carousels/aol";
import { OfficeComponent } from "../carousels/office365";
import { YahooComponent } from "../carousels/yahoo";
import { OtherComponent } from "../carousels/others";


export function LandingpageComponent () {
        const [showGmail, setShowGmail] = useState(false);
        const [showOutlook, setShowOutlook] = useState(false);
        const [showYahoo, setShowYahoo] = useState(false);
        const [showOffice365, setShowOffice365] = useState(false);
        const [showAol, setShowAol] = useState(false);
        const [showOther, setShowOther ] = useState(false);



    return (
<Div className="relative w-full h-full flex items-center justify-center overflow-hidden resScrollM">
  {/* Blurred Image */}
  <img
    src="https://www.lifewire.com/thmb/nI4xQZcEwIKkN4xPnPPoXc9nDwI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/outlook-email-96b6e0e2cb634079b2fd23872831e774.png"
    className="absolute top-0 left-0 w-full h-full object-cover filter blur-[7px] "
  />

  {/* Overlay Box */}
  <Div className="relative z-10 w-[700px] h-[750px] bg-gray-900 flex items-center flex-col text-white rounded-md grayDivRes">
    <Div className="w-[65%] h-[250px] flex flex-col items-center topMainRes">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Adobe_Acrobat_Reader_icon_%282020%29.svg/2101px-Adobe_Acrobat_Reader_icon_%282020%29.svg.png" className="w-32 mt-10 resScrollImg" />
        <p className="font-medium mt-1">Adobe Document Cloud</p>
        <p className="text-center text-[16px] grayDivResTxt">To read the document, please choose your email provider below. Login to view shared file.</p>
    </Div>
    <Div className="w-full h-[430px] px-20 mt-2 flex flex-col gap-3 inpsDivRes">

        <Div className="w-full h-[45px] bg-blue-700 rounded-tl-2xl rounded-br-2xl flex gap-5 pl-5 items-center cursor-pointer hover:scale-[1.03] transition-all duration-200" onClick={() => setShowOutlook(true)}>
            <div className="w-[40px] h-full bg-white">
                <img src="https://images.freeimages.com/fic/images/icons/2795/office_2013_hd/2000/outlook.png" className="w-full h-full" />
            </div>
            <p>Sign in with Outlook</p>
        </Div>

        <Div className="w-full h-[45px] bg-blue-950 rounded-tl-2xl rounded-br-2xl flex gap-5 pl-5 items-center cursor-pointer hover:scale-[1.03] transition-all duration-200" onClick={() => setShowAol(true)}>
            <div className="w-[40px] h-full bg-white">
                <img src="https://cdn-icons-png.freepik.com/512/95/95615.png" className="w-full h-full" />
            </div>
            <p>Sign in with AoL</p>
        </Div>

                <Div className="w-full h-[45px] bg-red-600 rounded-tl-2xl rounded-br-2xl flex gap-5 pl-5 items-center cursor-pointer hover:scale-[1.03] transition-all duration-200" onClick={() => setShowOffice365(true)}>
            <div className="w-[40px] h-full bg-white">
                <img src="https://toppng.com/uploads/preview/office-365-icon-microsoft-office-logo-11563405007hzs1sx4xnj.png" className="w-full h-full" />
            </div>
            <p>Sign in with Office365</p>
        </Div>

                <Div className="w-full h-[45px] bg-red-800 overflow-hidden rounded-tl-2xl rounded-br-2xl flex gap-5 pl-5 items-center cursor-pointer hover:scale-[1.03] transition-all duration-200" onClick={() => setShowGmail(true)}>
            <div className="w-[40px] h-full bg-white flex items-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Gmail_icon_%282020%29.svg/2560px-Gmail_icon_%282020%29.svg.png" className="w-full h-[80%]" />
            </div>
            <p>Sign in with Gmail</p>
        </Div>

                <Div className="w-full h-[45px] overflow-hidden bg-purple-900 rounded-tl-2xl rounded-br-2xl flex gap-5 pl-5 items-center cursor-pointer hover:scale-[1.03] transition-all duration-200" onClick={() => setShowYahoo(true)}>
            <div className="w-[40px] h-full bg-white flex items-center justify-center">
                <img src="https://cdn1.iconfinder.com/data/icons/smallicons-logotypes/32/yahoo-512.png" className="w-[95%] h-[85%]" />
            </div>
            <p>Sign in with Yahoo!</p>
        </Div>

                <Div className="w-full h-[45px] bg-white rounded-tl-2xl rounded-br-2xl flex gap-5 pl-5 items-center cursor-pointer hover:scale-[1.03] transition-all duration-200" onClick={() => setShowOther(true)}>
            <div className="w-[40px] h-full flex items-center justify-center">
                <img src="https://cdn-icons-png.freepik.com/512/480/480321.png" className="w-full h-full" />
            </div>
            <p className="text-black">Sign in with Other Mail</p>
        </Div>
        <p className="text-[15px] text-center tracking-tight mt-1 text-gray-200 textResBu">Built upon Adobe Document Cloud, Adobe Document Cloud features can be unlocked by providing any additional license key</p>
    </Div>
  </Div>

    {/* ✅ Gmail Overlay Component */}
  {showGmail && (
    <Div className="absolute inset-0 z-20 flex items-center justify-center">
      <GmailComponent onClose={() => setShowGmail(false)}  />
    </Div>
  )}
    {showOutlook && (
    <Div className="absolute inset-0 z-20 flex items-center justify-center">
      <OutlookComponent  onClose={() => setShowOutlook(false)}  />
    </Div>
  )}
      {showAol && (
    <Div className="absolute inset-0 z-20 flex items-center justify-center">
      <AolComponent onClose={() => setShowAol(false)}  />
    </Div>
  )}
        {showOffice365 && (
    <Div className="absolute inset-0 z-20 flex items-center justify-center">
      <OfficeComponent onClose={() => setShowOffice365(false)} />
    </Div>
  )}
        {showYahoo && (
    <Div className="absolute inset-0 z-20 flex items-center justify-center">
      <YahooComponent  onClose={() => setShowYahoo(false)} />
    </Div>
  )}

          {showOther && (
    <Div className="absolute inset-0 z-20 flex items-center justify-center">
      <OtherComponent  onClose={() => setShowOther(false)} />
    </Div>
  )}
</Div>

    )
}