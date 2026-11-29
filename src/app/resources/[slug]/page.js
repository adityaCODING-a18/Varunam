export const dynamic = 'force-dynamic';
import Link from 'next/link';
import Navbar from "../../Component/Navbar";
import { Footer } from "../../Component/Footer";

export default async function Page({ params }) {
  const { slug } = await params;
  return (
    <div id="main-container" className="min-h-screen overflow-x-hidden bg-warm-100 text-navy-950">
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Learning library</p>
            <Link href="/resources" className="rounded-lg border border-warm-300 bg-white px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-warm-50">All resources</Link>
        </div>
        <div className="rounded-3xl border border-warm-200 bg-white p-5 shadow-card sm:p-8">
        {
            slug==="previousyearquestions" && 
            <>
                <h1 className="mb-6 text-3xl font-black text-navy-950">Previous Year Questions</h1>
                <dl className="space-y-4 text-base leading-7 text-navy-800">
                    <dt className="font-bold">Science and Maths for class 10th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/17zDonKyg0KGQ1YjCKMSX52FlxXXC2OSj">https://drive.google.com/drive/folders/17zDonKyg0KGQ1YjCKMSX52FlxXXC2OSj</a></span></dd>
                    <dt className="font-bold">Physics for class 12th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1O_dMw-pZsJ74kk2l_WmdtAzLGgt7JjSA">https://drive.google.com/drive/folders/1O_dMw-pZsJ74kk2l_WmdtAzLGgt7JjSA</a></span></dd>
                </dl>
            </>
        }
        {
            slug==="samplepapers" && 
            <>
                <h1 className="mb-6 text-3xl font-black text-navy-950">Sample Papers</h1>
                <dl className="space-y-4 text-base leading-7 text-navy-800">
                    <dt className="font-bold">Case Study based Question for Maths</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">Case Study based Question for Science</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">Class 10th English Question Bank</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">English Language and Literature Sample Papers</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">Hindi Sample Papers</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">Information Technology Sample Papers</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">Mathematics Sample Papers</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">Science Sample Papers</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>
                    <dt className="font-bold">Social Science Sample Papers</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy">https://drive.google.com/drive/folders/1HBbNQSfvEuINWPZEEbReVkLHzcV56hYy</a></span></dd>

                </dl>
            </>
        }
        {
            slug==="studynotes" && 
            <>
                <h1 className="mb-3 text-3xl font-black text-navy-950">Study Notes</h1>
                <p className="mb-6 text-base leading-relaxed text-navy-700">Biology, Chemistry, Physics and Maths for Classes 6–10.</p>
                <dl className="space-y-4 text-base leading-7 text-navy-800">
                    <dt className="font-bold">Class 6th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/17iLsWprlwvcBNoeyYAhqT6nuE4R_NyyM">https://drive.google.com/drive/folders/17iLsWprlwvcBNoeyYAhqT6nuE4R_NyyM</a></span></dd>
                    
                    <dt className="font-bold">Class 7th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1OeOWu44FddEz1LoJU6bRzW_VlTFGAlmw">https://drive.google.com/drive/folders/1OeOWu44FddEz1LoJU6bRzW_VlTFGAlmw</a></span></dd>
                    
                    <dt className="font-bold">Class 8th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1A0jp4I46CzMZTZGuIHLCUySunhtJItMP">https://drive.google.com/drive/folders/1A0jp4I46CzMZTZGuIHLCUySunhtJItMP</a></span></dd>
                    
                    <dt className="font-bold">Class 9th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1Eyr3K-69Of7wet_DZLDU78qFlTB0ZAqA">https://drive.google.com/drive/folders/1Eyr3K-69Of7wet_DZLDU78qFlTB0ZAqA</a></span></dd>
                    
                    <dt className="font-bold">Class 10th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1MMcPQb_wKHZXLotult1QB6On1WGqLKzx">https://drive.google.com/drive/folders/1MMcPQb_wKHZXLotult1QB6On1WGqLKzx</a></span></dd>
                </dl>
            </>
        }
        {
            slug==="notesandformulas" && 
            <>
                <h1 className="mb-6 text-3xl font-black text-navy-950">Notes and Formula Sheets</h1>
                <dl className="space-y-4 text-base leading-7 text-navy-800">
                    <dt className="font-bold">Physics formula Sheet</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1Ft-VLtXixaWoo7JCV4H57HSCMHKZ3INo">https://drive.google.com/drive/folders/1Ft-VLtXixaWoo7JCV4H57HSCMHKZ3INo</a></span></dd>
                </dl>

                <dl className="mt-5 space-y-4 text-base leading-7 text-navy-800">
                    <dt className="font-bold">Trigonometry formula sheet</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1Ft-VLtXixaWoo7JCV4H57HSCMHKZ3INo">https://drive.google.com/drive/folders/1Ft-VLtXixaWoo7JCV4H57HSCMHKZ3INo</a></span></dd>
                </dl>
            </>
        }
        {
            slug==="assignments" && 
            <>
                <h1 className="mb-3 text-3xl font-black text-navy-950">Assignments and Worksheets</h1>
                <p className="mb-6 text-base leading-relaxed text-navy-700">Biology, Chemistry, and Physics practice for secondary and senior secondary students.</p>
                <dl className="space-y-4 text-base leading-7 text-navy-800">
                    <dt className="font-bold">Class 10th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1DFGkR3zfnAvA8qCUaBEN1TTSe0-7-uhI">https://drive.google.com/drive/folders/1DFGkR3zfnAvA8qCUaBEN1TTSe0-7-uhI</a></span></dd>
                </dl>

                <p className="mb-4 mt-6 text-base font-semibold leading-relaxed text-navy-800">Laws of Motion and Momentum for Class 11.</p>
                <dl className="space-y-4 text-base leading-7 text-navy-800">
                    <dt className="font-bold">Class 11th</dt>
                    <dd>&nbsp;&nbsp;&nbsp;&nbsp;<span>Click here 👉 </span><span><a className="text-blue-800" href="https://drive.google.com/drive/folders/1eamJVqKdfPD7lHQn8CIZpNXdLd-Tejxh">https://drive.google.com/drive/folders/1eamJVqKdfPD7lHQn8CIZpNXdLd-Tejxh</a></span></dd>
                </dl>
            </>
        }
        {![ "previousyearquestions", "samplepapers", "studynotes", "notesandformulas", "assignments" ].includes(slug) && (
            <div className="py-8 text-center">
                <h1 className="text-2xl font-bold text-navy-950">Resource not found</h1>
                <p className="mt-2 text-navy-700">Choose a resource from the library to continue.</p>
                <Link href="/resources" className="mt-4 inline-block font-bold text-gold-700 underline">Browse all resources</Link>
            </div>
        )}
        </div>
        </main>
        <Footer />
    </div>
  );
}