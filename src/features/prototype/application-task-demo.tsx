import { useState } from "react";

const processes = [
  { name: "Wprowadzanie faktur dostawców", count: 500, minutes: 5, corrections: 8, typical: 80 },
  {
    name: "Rozliczanie wydatków pracowniczych",
    count: 300,
    minutes: 8,
    corrections: 25,
    typical: 60,
  },
  {
    name: "Weryfikacja dokumentów nowych dostawców",
    count: 140,
    minutes: 18,
    corrections: 30,
    typical: 45,
  },
];

export function ApplicationTaskDemo({
  result,
  candidateName,
  videoFile,
}: {
  result?: string;
  candidateName: string;
  videoFile: string;
}) {
  const [videoError, setVideoError] = useState(false);
  const videoSrc = `${import.meta.env.BASE_URL}videos/${videoFile}`;
  return (
    <section className="record-task-demo" aria-labelledby="demo-task-heading">
      <h3 id="demo-task-heading">Zadanie testowe</h3>
      <p className="record-caption">
        Symulacja do prototypu. Firma i dane poniżej są fikcyjne.{" "}
        {result
          ? "To podgląd nowego zadania, nie część pierwotnie wysłanej aplikacji."
          : "Zgłoszenie i CV przygotowano na potrzeby demonstracji."}
      </p>
      <p>
        BrightLabs może przygotować jeden mały pilot automatyzacji dla działu finansowego. Porównaj
        trzy procesy i wybierz jeden do pilota albo uzasadnij, dlaczego na tym etapie nie należy
        wybierać żadnego.
      </p>
      <ul className="record-task-processes" aria-label="Procesy finansowe do wyboru">
        {processes.map((process) => (
          <li key={process.name}>
            <h4>{process.name}</h4>
            <dl>
              <div>
                <dt>Sprawy miesięcznie</dt>
                <dd>{process.count}</dd>
              </div>
              <div>
                <dt>Średni czas ręcznej obsługi</dt>
                <dd>{process.minutes} min</dd>
              </div>
              <div>
                <dt>Sprawy wymagające poprawki lub dodatkowego kontaktu</dt>
                <dd>{process.corrections}%</dd>
              </div>
              <div>
                <dt>Udział typowych spraw</dt>
                <dd>{process.typical}%</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <p>
        Uzasadnij wybór na podstawie danych. Wyjaśnij, jakich narzędzi użyjesz i dlaczego, wskaż
        jedną miarę wyniku oraz ważną niewiadomą lub ryzyko. Nie ma jednej z góry ustalonej
        poprawnej odpowiedzi.
      </p>
      <p>
        W filmie pokaż tok rozumowania i podejmowane decyzje. Maksymalna długość to 30 minut; film
        może być krótszy.
      </p>
      {result && (
        <>
          <h4 className="mt-6">Krótki rezultat (symulacja)</h4>
          <p>{result}</p>
        </>
      )}
      <section className="record-video" aria-labelledby="demo-video-heading">
        <h4 id="demo-video-heading">Film kandydata</h4>
        <p className="record-caption" id="demo-video-disclaimer">
          Nagranie demonstracyjne. Postać, dane i rozwiązanie są fikcyjne. Przesyłanie filmu przez
          kandydata i automatyczna ocena nie są zaimplementowane.
        </p>
        <video
          src={videoSrc}
          aria-label={`Film demonstracyjny - ${candidateName}`}
          aria-describedby="demo-video-disclaimer"
          controls
          playsInline
          preload="metadata"
          onError={() => setVideoError(true)}
          onLoadedData={() => setVideoError(false)}
        >
          Twoja przeglądarka nie obsługuje odtwarzacza. Otwórz plik MP4, korzystając z linku
          poniżej.
        </video>
        {videoError && (
          <p role="alert" className="error-message">
            Nie udało się wczytać lub odtworzyć nagrania. Otwórz plik MP4 albo odśwież stronę.
          </p>
        )}
        <a className="text-sm underline" href={videoSrc} target="_blank" rel="noopener noreferrer">
          Otwórz plik MP4 w nowej karcie
        </a>
      </section>
    </section>
  );
}
