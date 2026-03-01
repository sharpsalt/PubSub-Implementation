class PubSub{

    constructor(){
        this.subscribers={}; //{'eventName':[cb_subs1,cb_subs2,cb_subs3....]}
    }

         /**
         * @param event->It is a string denoting unqiue event fired
         * @param callback->For a subscriber what method should be executed whe an event is fired
         */
    subscribe(event,callback){
        if(!this.subscribers[event]){
            //currently no subsrciber was registerd for the event 
            this.subscribers[event]=[];
        }
        this.subscribers[event].push(callback);
        return ()=>this.unsubscribe(event,callback);
    }

    unsubscribe(event,callback){
        if(!this.subscribers[event])return;

        this.subscribers[event]=this.subscribers[event].filter(cb=>cb!=callback);
    }
        /**
         * 
         * @param event ->It is a string denoting unique event fired
         * @param data->For the given event what data should be passed along with publsihing the event
         */
    publish(event,data){
        if(!this.subscribers[event]){
            console.log("Nobody has subsribed for it");
            return;
        }
        //if it is subribed then the store published the event with some data 
        //did domeone subscribe to airforce yes-->2 log kiye the like cb1,cb2
        this.subscribers[event].forEach(callback=>callback(data));
        //ek baar ofrEach ak achaa se dekhlena qki hum bhulte rehte hai 
    }

}

// const pb=new PubSub();
// const unsubAirforce1=pb.subscribe('airforce',(data)=>console.log("Subscriber 1 for airforce",data));
// const unsubAirforce2=pb.subscribe('airforce',(data)=>console.log("Subsruber 2 of airforce",data));
// const unsubNewBalance1=pb.subscribe('new balance',(data)=>console.log("Subsriber 1 of new balance",data));

// pb.publish('airforce',{shoeName:'something 1'});
// unsubAirforce1();
// pb.publish('new balance',{shoeName:'somehting 2'});
// pb.publish('airforce',{shoeName:'jordan airforce'});


//There would be multiple subsriber for an event lile
/**
 * Suppose i want AIRFORCE , and my friend also want AIRFORCE
 * Basically, in the easy way if i say, when the store publishes the AIRFORCE event then it shouldn't just notify you , it also needed to notify me too, so technically we need to store a data structure 
 * in which for an event what all callbacks are registered should be stored
 * multiple entity should be subsribeed to the same event 
 * 
 * Different actions will be performed by every subscriber whenwever a common event is fired
 *  
 */


/**
 * I have Subsriber function 
 * now someone has called pubsub.subscribe('airforce',cb1);
 * pubsub.subscribe('airforce',cb2)
 * pubsub.subscribe('newjordan',cb3)
 * 
 * so the moment when we call subscribe then we weill check if there is any key in that event
 * like do you see airforce key ... if there is nothing then i will create airforce as a key as empty array 
 * now i will push my callback into that array
 * 
 * now someone again subsrcibed for airforce so there we don't have to make new array just push that callback 
 * since we have no enty of newbalace so we will create new netery of newbalance as a key with empty array and then push callback3 here 
 */


/**
 * In Javascripts functions are first class citizen like 
 * you can't only invoke functions but also can pass as argument and return it too
 */










