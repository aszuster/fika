// Igual que createClient (./client), pero baja la librería de Supabase (~65 KB
// comprimida) recién cuando se usa, en vez de sumarla al JavaScript inicial
// de todas las páginas. Para el navbar, los favoritos y el modal de registro,
// que la usan después de que la página ya se ve.
export const loadClient = async () => {
  const { createClient } = await import("./client");
  return createClient();
};
