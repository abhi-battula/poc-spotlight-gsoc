import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ContributorPage from './pages/ContributorPage.tsx';
import Contributors from './pages/Contributors.tsx';

// function App() {

//   const [data, setData] = useState<any>(null);

//   useEffect(() => {
//     fetch("/src/content/kris-stern.adoc")
//       .then((res) =>{ console.log("111111",res);
//        return res.text()})
//       .then((text) => {
//         console.log("22222 text",text);
        
//         const parsed = parseAdoc(text);
//         console.log("parsed data----->",parsed);
        
//         setData(parsed);
//       });
//   }, []);
  
//     if (!data) return <div>Loading...</div>;
//   console.log("data--->",data);
  
//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>{data.title}</h1>
//       <p>GitHub: {data.github}</p>
//       <p>Year: {data.year}</p>
//       <hr /><hr /><hr />
//       <div dangerouslySetInnerHTML={{ __html: data.html }} /> 
//       {/* injecting HTML into react */}
//     </div>
//   );
// }

// function App() {
//   const contributors = getAllContributors();

//   return (
//     <div>
//       <h1>Contributors</h1>

//       {contributors.map((c) => (
//         <div key={c.slug}>
//           <h2>{c.title}</h2>
//           <p>{c.github}</p>
//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// }

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Contributors />} />
        <Route path="/contributors/:slug" element={<ContributorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
