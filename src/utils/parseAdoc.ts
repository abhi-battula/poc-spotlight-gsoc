// import asciidoctor from 'asciidoctor'

// const Asciidoctor = (asciidoctor as any).default()

// // import asciidoctor from 'asciidoctor'

// // const Asciidoctor = asciidoctor() 

// export function parseAdoc(content: string) {
//     const doc = Asciidoctor.load(content);
//     const html = Asciidoctor.convert(content)
//     return {
//         html,
//         title: doc.getDocumentTitle(),
//         github: doc.getAttribute("page-github"),
//         year: doc.getAttribute("page-firstcommit"),
//     }
// }


import asciidoctor from 'asciidoctor'

const Asciidoctor = (asciidoctor as any).default()

export function parseAdoc(content: string) { // this function takes raw .adoc text as input

  const doc = Asciidoctor.load(content) // this will parse .adoc internally and give access to title and all other attiributes ( like :github)
  const html = Asciidoctor.convert(content) // convert full .adoc to HTML String
  console.log("avatar-->","static/"+doc.getAttribute('page-image'));
  
  return { // this is the data layer object
    html,
    title: doc.getDocumentTitle(),
    github: doc.getAttribute('page-github'),
    year: doc.getAttribute('page-firstcommit'),
    avatar: "static/"+doc.getAttribute('page-image')
  }
}
// the above function is doing 2 important things 
// 1. Content conversion (adoc → HTML)
// 2. Data extraction (metadata)