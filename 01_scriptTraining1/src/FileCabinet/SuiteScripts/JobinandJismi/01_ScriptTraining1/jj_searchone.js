/**
 * @NApiVersion 2.1
 * @NScriptType ScheduledScript
 */
define(['N/log', 'N/search'],
    /**
 * @param{log} log
 * @param{search} search
 */
    (log, search) => {

        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        const execute = (scriptContext) => {

            let customerSearch=search.create({
                type:search.Type.CUSTOMER,
                filters:[['subsidiary','anyof',48],
                        'AND',
                        ['createddate','within','lastmonth']
                ],
                columns:[
                    'entityid',
                    'subsidiary',
                    'salesrep',
                    'email',
                    'createddate'
                ]
            })

            customerSearch.run().each(function(result){
                var name=result.getValue({name:'entityid'})
                var subsidiary=result.getText({name:'subsidiary'})
                var salesrep=result.getText({name:'salesrep'})
                var email=result.getValue({name:'email'})
                var created=result.getValue({name:'createddate'})

                log.debug({
                    title:'customer',
                    details:{
                        name:name,
                        subsidiary:subsidiary,
                        salesrep:salesrep,
                        email:email,
                        created:created

                    }
                })

                return true
                
            })

        }

        return {execute}

    });
