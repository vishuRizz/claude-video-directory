import Foundation
import Vision
import CoreImage
let a = CommandLine.arguments
let h = VNImageRequestHandler(url: URL(fileURLWithPath: a[1])); let req = VNGenerateForegroundInstanceMaskRequest()
try h.perform([req]); guard let r = req.results?.first else { print("no result"); exit(1) }
let m = try r.generateScaledMaskForImage(forInstances: r.allInstances, from: h)
let ci = CIImage(cvPixelBuffer: m); let ctx = CIContext()
try ctx.writePNGRepresentation(of: ci, to: URL(fileURLWithPath: a[2]), format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
print("ok", ci.extent)
