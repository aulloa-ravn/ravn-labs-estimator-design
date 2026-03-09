import data from '@/../product/sections/estimate-output/data.json'
import { EstimateOutput } from './components/EstimateOutput'

export default function EstimateOutputPreview() {
  return (
    <EstimateOutput
      document={data.estimateDocument}
      features={data.documentFeatures}
      risks={data.documentRisks}
      teamRoles={data.documentTeamRoles}
      comparables={data.documentComparables}
      assumptions={data.documentAssumptions}
      onFlavorChange={(flavor) => console.log('Flavor changed:', flavor)}
      onExportWebLink={() => console.log('Export web link')}
      onExportMarkdown={() => console.log('Export markdown')}
      onCopyToClipboard={() => console.log('Copy to clipboard')}
    />
  )
}
