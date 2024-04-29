
const checkIsViewTransitionSupported = () => {
    return Boolean(document.startViewTransition)
}


const fecthUrl = async (url) => {
    //obtener por fetch el contenido de la pagina
    const response = await fetch(toUrl.pathname)
    const html = await response.text()

    // regex para obtener el body de la pagina
    const [,body] = html.match(/<body[^>]*>([\s\S.]*)<\/body>/i)
    return body
}

export const startViewTransition = async (url) => {

    console.log('startViewTransition')
    if (!checkIsViewTransitionSupported()) return


    window.navigation.addEventListener('navigate', (event) => {
        const toUrl = new URL(event.destination.url)
    
        if(location.origin !== toUrl.origin) return
    
        event.intercept({
          async handler(){
            //vamos a cargar la pagina destino
            const body = await fecthUrl(url)

            document.startViewTransition(() => {
              document.body.innerHTML = body
              document.documentElement.scrollTop = 0
            })
    
          }
        })
    
    
      })

}