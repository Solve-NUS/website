import Link from "next/link";

const Archive: React.FC = () => {
  return (
    <>
      <h1>Archives</h1>
      <div className="flex flex-col gap-2 text-left">
        <div>
          <p>
            We are in the process of preparing solutions and uploading our old
            puzzle sets here. Stay tuned for more!
          </p>
          <h2>AY26/27 Sem 1</h2>
          <ul>
            <li>
              <Link href="/archives/W5 Puzzles (Music).pdf">
                Week 5: Music
              </Link>
              {", "}
              <Link href="https://www.callingit.in/1/#KBLrW70C0qajq4cR-YW9nWKFZrQY5riW8IXssfQY5XoRv5FGs-VGhlIFJlY2l0YWwgKEEgTXVzaWNhbCBKb3VybmV5KQ==-">
                Meta Answer Checker
              </Link>
            </li>
            <li>
              <Link href="/archives/W9 Puzzles (Internet).pdf">
                Week 9: Internet
              </Link>
              {", "}
              <Link href="https://www.callingit.in/1/#hr7gksCZJpPaXjti-qOY6rFDFfLEOsNQAhr5r/lB0CXdFj9N9-SGFja2VkIE9mZiAoNDA0OiBBbnN3ZXIgTm90IEZvdW5kKQ==-">
                Meta Answer Checker
              </Link>
            </li>
            <li>
              <Link href="/archives/W11 Puzzles (Halloween).pdf">
                Week 11: Halloween
              </Link>
              {", "}
              <Link href="https://www.callingit.in/1/#6QwXThAaj3lhT8Xp-nzBLXVM2IGNsOSBhKZ8pE1cgLkdC8IjN-VHJpY2t5IFRyZWF0cyAoQWxsIEhhbGxvd3MnIEV2ZSk=-">
                Meta Answer Checker
              </Link>
            </li>
            <li>
              <Link href="/archives/W12 Puzzles (Geography).pdf">
                Week 12: Geography
              </Link>
              {", "}
              <Link href="https://www.callingit.in/1/#dpiMFW4eFN/oEKnS-2LGYuuUOSseXShlNscpiLABLAD5nG6w8-RnJlZSBGbG93IChBbGwgT3ZlciB0aGUgTWFwKQ==-">
                Meta Answer Checker
              </Link>
            </li>
          </ul>
          <h2>AY24/25 Sem 2</h2>
          <ul>
            <li>
              <Link href="/archives/AY2425S2_W1.pdf">
                Week 1: Musical Theatre
              </Link>
            </li>
            <li>
              <Link href="/archives/AY2425S2_W4.pdf">Week 4: Linguistics</Link>
            </li>
            <li>
              <Link href="/archives/AY2425S2_W13.pdf">Week 13: Week 13</Link>
            </li>
          </ul>
          <h2>AY24/25 Sem 1</h2>
          <ul>
            <li>
              <a href="https://nuspuzzlehunt.com/">
                Week 2: Orientation Hunt 2024
              </a>
            </li>
            <li>
              <Link href="/archives/AY2425S1_W3.pdf">Week 3: Food Fiesta</Link>
            </li>
            <li>
              <Link href="/archives/AY2425S1_W6.pdf">Week 6: NYT Games</Link>
            </li>
            <li>
              <Link href="/archives/AY2425S1_W9.pdf">
                Week 9: Love Languages
              </Link>
            </li>
            <li>
              <Link href="/archives/AY2425S1_W12.pdf">Week 12: Board Games</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Archive;
