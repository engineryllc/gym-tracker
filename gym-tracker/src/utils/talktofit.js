export const TALKTOFIT_VIEWER_URL = 'https://cihataykas.github.io/talktofit-3d-exercises/'

let catalogRequest

export function loadTalkToFitCatalog() {
  if (!catalogRequest) {
    catalogRequest = fetch(`${TALKTOFIT_VIEWER_URL}catalog.json`)
      .then(response => {
        if (!response.ok) throw new Error(`Catalog request failed (${response.status})`)
        return response.json()
      })
      .then(catalog => catalog.sort((a, b) => a.name.localeCompare(b.name)))
      .catch(error => {
        catalogRequest = null
        throw error
      })
  }

  return catalogRequest
}
