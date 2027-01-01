import { ElDialog, ElDialogPanel } from '@tailwindplus/elements/react'

import { Container } from '@/components/elements/container'
import { Document } from '@/components/elements/document'

/**
 * POPIA notice about the Datamax and Bytemark incident: a band under the navbar that opens the full text.
 * The wording is the practice's own notice to clients, so change it only when the practice sends a new version.
 */
export function SecurityNotice() {
  return (
    // The full text is in the HTML of every page; data-nosnippet keeps it out of search result snippets.
    <aside aria-labelledby="security-notice-heading" data-nosnippet="" className="bg-mist-200">
      <Container className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="flex gap-3">
          <svg
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden="true"
            className="size-6 shrink-0 text-mist-950"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
            />
          </svg>
          <div>
            <h2 id="security-notice-heading" className="text-base/6 font-semibold text-mist-950">
              Important Patient Information
            </h2>
            <p className="mt-1 text-sm/6 text-mist-700">
              Notification regarding a recent third-party medical aid billing security incident.
            </p>
          </div>
        </div>
        <button
          type="button"
          command="show-modal"
          commandfor="security-notice"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-mist-950/30 px-4 py-2 text-sm/7 font-medium text-mist-950 hover:bg-mist-950/10"
        >
          Read notification
        </button>
      </Container>

      <ElDialog>
        <dialog
          id="security-notice"
          aria-labelledby="security-notice-title"
          className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-xl bg-mist-50 backdrop:bg-mist-950/50"
        >
          <ElDialogPanel>
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-mist-200 bg-mist-50 py-4 pr-4 pl-6 sm:pr-6 sm:pl-8">
              <h2 id="security-notice-title" className="pt-1 font-display text-3xl/9 text-mist-950">
                Important Patient Information
              </h2>
              <button
                type="button"
                command="close"
                commandfor="security-notice"
                aria-label="Close"
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-mist-950 hover:bg-mist-950/10"
              >
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <Document className="px-6 py-6 sm:px-8 sm:py-8">
              <p>Dear Client,</p>
              <p>
                In accordance with the Protection of Personal Information Act (POPIA), we wish to inform you of a recent
                security incident involving Datamax and Bytemark, third-party service providers involved in the
                processing of medical aid claims.
              </p>
              <p>
                The information potentially affected by this incident includes patient identification details, medical
                aid information, diagnosis and procedure codes, and billing information.
              </p>
              <p>
                Datamax and Bytemark has, to date, found no evidence that personal information was copied from its
                systems, but cannot be ruled out. At present, there is no confirmation that any patient information
                relating to our practice has been accessed, copied or otherwise compromised.
              </p>
              <p>We would also like to clarify the following in relation to the systems used by our practice:</p>
              <ul>
                <li>
                  <strong>
                    Clinical records: No confidential therapy session content or clinical notes were involved in this
                    incident. All clinical notes are maintained in hard-copy format, securely stored and remain
                    unaffected.
                  </strong>
                </li>
                <li>
                  Panacea database: Our Panacea database is stored locally on a secure laptop and is not hosted on the
                  Panacea cloud. No evidence has been found that Panacea was used to gain unauthorised access to
                  individual practice computer systems.
                </li>
                <li>The practice immediately changed passwords.</li>
                <li>The practice has notified the information regulator.</li>
                <li>
                  Medical aid claims: Our medical aid claims are submitted through Panacea, which facilitates the claims
                  process involving the relevant third-party service providers. We are therefore notifying you as a
                  precaution and in the interest of transparency.
                </li>
              </ul>
              <p>
                The service provider has implemented additional security measures, notified the Information Regulator
                and appointed independent forensic investigators to investigate the incident. The identity of those
                responsible has not yet been established.
              </p>
              <p>
                As a precaution, we encourage you to remain vigilant regarding any unusual or suspicious communications,
                particularly messages requesting personal, medical aid or financial information. Such communications
                could potentially be attempts at fraud or impersonation. Please do not share personal information or
                click on suspicious links unless you have independently verified the legitimacy of the request.
              </p>
            </Document>
          </ElDialogPanel>
        </dialog>
      </ElDialog>
    </aside>
  )
}
