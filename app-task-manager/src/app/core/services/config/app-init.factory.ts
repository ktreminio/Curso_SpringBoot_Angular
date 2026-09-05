import { ConfigService } from "./config.service";

export function initializeApp(configInitService: ConfigService): () => Promise<any> {
  return (): Promise<any> => {
    return new Promise((resolve, reject) => {
      configInitService.getConfig().subscribe(
        (config) => {
          if (!config) {
            console.error("Error al cargar la configuración");
          }
          resolve(true);
        },
        (error) => {
          console.error("Error al cargar la configuración:", error);
          reject(error);
        }
      );
    });
  };
}
