const ControllerPlace = require('./../Controller/Place')

module.exports = function (app) {
	app.post('/places/sumbitplace', async (req, res) => {
		const place = req.body
		let result = await ControllerPlace.submitPlace(place)
		if (result) {
			res.json({
				submitSuccess: true,
				...result,
			})
		} else {
			res.status(500)
		}
	})

	app.post(`/place/getplaces`, async (req, res) => {
		const idPlace = req.body.idPlace || null
		const result = await ControllerPlace.getPlaces(idPlace)

	//	console.log("🚀 ~ app.post ~ result:", result)
		
		if (result) res.send(result)
		res.status(500)
	})

	app.post('/place/deleteplace', async (req, res) => {
		const idPlace = req.body.idPlace
		let result = await ControllerPlace.deletePlace(idPlace)
		if (result) res.send(true)
		res.status(500)
	})
}
