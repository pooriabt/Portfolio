declare module "@mapbox/mapbox-gl-rtl-text" {
  interface RtlTextPluginInstance {
    applyArabicShaping?: (text: string) => string;
    processBidirectionalText?: (
      text: string,
      lineBreakPoints: number[]
    ) => string[];
  }

  type RtlTextPluginFactory = () => Promise<RtlTextPluginInstance>;

  const rtlTextPlugin:
    | RtlTextPluginFactory
    | Promise<RtlTextPluginInstance>
    | RtlTextPluginInstance
    | {
        default?:
          | RtlTextPluginFactory
          | Promise<RtlTextPluginInstance>
          | RtlTextPluginInstance;
        applyArabicShaping?: (text: string) => string;
        processBidirectionalText?: (
          text: string,
          lineBreakPoints: number[]
        ) => string[];
      };

  export default rtlTextPlugin;
}
