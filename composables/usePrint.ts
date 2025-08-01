export const printElement = async (elementId: string, landscape: boolean = false) => {
    // Get HTML to print from element
    const dom = document.getElementById(elementId) as HTMLElement;
    const prtHtml = dom.innerHTML;

    // Get all stylesheets HTML
    let stylesHtml = '';
    for (const node of [...document.querySelectorAll('link[rel="stylesheet"], style')]) {
        stylesHtml += node.outerHTML;
    }
    // Open the print window
    const WinPrint = window.open('', '', 'left=100,top=60,bottom=0,right=0,fullscreen="no",toolbar=0,scrollbars=0,status=0,width=' + Math.min(screen.availWidth, 1500) + ',height=' + (screen.availHeight - 150));
    if (WinPrint) {
        WinPrint.document.write(`<!DOCTYPE html>
                    <html lang="en" xml:lang="km">
                      <head>
                        ${stylesHtml}
                        <style>
                            body{
                                max-width: ${landscape ? 'auto' : '800px'};
                                margin: 0 auto;
                            }
                            @media print{
                                button{
                                    display: none;
                                }
                            }
                        </style>
                      </head>
                      <body>
                      <button style="border: solid black 1px; background-color: lightblue; width: 100px" onclick="window.print()">print</button>
                        ${prtHtml}
                      </body>
                    </html>`);

        // WinPrint.document.close();
        WinPrint.focus();
        const images = document.querySelectorAll("img");

        // Loop through the images and load them
        for (const image of images) {
            try {
                const imageUrl = image.src;
                const imageData = await fetch(imageUrl).then((response) => response.blob());
                image.src = URL.createObjectURL(imageData);
            } catch {
            }
        }
        setTimeout(() => {
            WinPrint.print();
        }, 1000)
        // setTimeout(() => {
        //     WinPrint.close();
        // }, 1000);
    }
}